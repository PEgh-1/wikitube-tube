// Boucle Gemini (PRODUCTION.md §3, §15, §16). À coller dans browser_run_code_unsafe (playwright-a) : `async (page) => { ...ce fichier...; return W.startBatch(...) }`
// Définit ctx.__wkst.genOne et ctx.__wkst.startBatch(nom, [URL des lots], dossier Windows, [fichiers à sauter], nb d'onglets).
// État : ctx.__wkst.loops.<nom> = { state: running | finished | limit | stopped-download, done, errors, limit, pending }.
// S'arrête à « Limite atteinte » et après 3 échecs de téléchargement d'affilée. Ouvre ses propres onglets, ne touche pas aux autres.
const ctx = page.context();
const W = ctx.__wkst = ctx.__wkst || { loops: {} };
W.genOne = async (p, prompt, dest) => {
  await p.goto('https://gemini.google.com/app', { waitUntil: 'domcontentloaded' });
  const ed = p.locator('div.ql-editor[contenteditable="true"]').first();
  await ed.waitFor({ timeout: 30000 });
  await ed.click();
  await p.keyboard.insertText('Generate an image: ' + prompt);
  await p.waitForTimeout(500);
  await p.keyboard.press('Enter');
  const t0 = Date.now();
  while (Date.now() - t0 < 150000) {
    await p.waitForTimeout(3000);
    if (await p.locator('img.image.loaded').count()) break;
    const txt = (await p.locator('main').innerText().catch(() => '')).slice(-1500);
    if (/Limite atteinte|limit resets|as soon as your limit/i.test(txt)) return { limit: txt.slice(-300) };
    if (/encountering an error|something went wrong|Un problème est survenu|Une erreur s'est produite/i.test(txt)) return { err: 'gemini-error' };
  }
  if (!(await p.locator('img.image.loaded').count())) return { err: 'no-image' };
  await p.locator('img.image.loaded').first().hover();
  await p.locator('generated-image button[aria-label="Plus d\'options"]').first().click({ timeout: 10000 });
  const [dl] = await Promise.all([
    p.waitForEvent('download', { timeout: 60000 }),
    p.locator('.cdk-overlay-container button:has-text("Télécharger")').first().click({ timeout: 10000 }),
  ]);
  await dl.saveAs(dest);
  return { ok: true };
};
W.startBatch = (name, batchUrls, folder, skip, nTabs) => {
  const L = W.loops[name] = { done: [], errors: [], stop: false, state: 'starting', limit: null, dlFail: 0, pending: [] };
  (async () => {
    const items = [];
    for (const u of batchUrls) { const b = await (await fetch(u)).json(); for (const [f, pr] of b.items) if (!skip.includes(f)) items.push([f, pr + (b.tail ? ' ' + b.tail : '')]); }
    L.pending = items.map((i) => i[0]); L.state = 'running';
    const worker = async () => {
      const p = await ctx.newPage();
      while (items.length && !L.stop) {
        const [f, pr] = items.shift();
        let res = null;
        for (let k = 0; k < 3 && !L.stop; k++) {
          try { res = await W.genOne(p, pr, folder + '\\' + f); } catch (e) {
            res = { err: String(e).slice(0, 200) };
            if (/download|Télécharger|Plus d'options/i.test(String(e))) { L.dlFail++; if (L.dlFail >= 3) { L.stop = true; L.state = 'stopped-download'; } }
          }
          if (res.ok || res.limit) break;
        }
        if (res && res.ok) { L.done.push(f); L.dlFail = 0; }
        else if (res && res.limit) { L.limit = res.limit; L.stop = true; L.state = 'limit'; items.unshift([f, pr]); }
        else L.errors.push([f, res]);
        L.pending = items.map((i) => i[0]);
      }
      L.tabs = (L.tabs || 0) + 1;
      if (L.tabs >= nTabs && L.state === 'running') L.state = 'finished';
    };
    for (let i = 0; i < nTabs; i++) { worker().catch((e) => L.errors.push(['worker', String(e).slice(0, 300)])); await new Promise((r) => setTimeout(r, 8000)); }
  })().catch((e) => { L.state = 'crash ' + String(e).slice(0, 300); });
  return 'started';
};
