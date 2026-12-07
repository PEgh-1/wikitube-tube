#!/usr/bin/env python3
"""Planches de contrôle d'un rendu (PRODUCTION.md §5).
usage : python3 scripts/tools/qc.py <dossier out de l'épisode> <dossier build de l'épisode> <dossier de sortie>
Écrit first60-N.jpg (une image toutes les 2 s jusqu'à 60 s), annot-N.jpg (une image par encart, flèche,
schéma, gag, étiquette NEXT, plus besoin / erreurs / récap / fin) et shorts.jpg (6 images par Short)."""
import json, os, subprocess, sys
from PIL import Image, ImageDraw

out, build, dst = sys.argv[1:4]
os.makedirs(dst, exist_ok=True)
tmp = os.path.join(dst, "_frames"); os.makedirs(tmp, exist_ok=True)

def grab(video, t, name):
    f = os.path.join(tmp, name + ".jpg")
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-ss", f"{max(t, 0):.2f}", "-i", video, "-frames:v", "1", "-q:v", "3", f], check=True)
    return f

def sheets(items, prefix, cols, rows, w, h):
    n = cols * rows
    for k in range(0, len(items), n):
        sh = Image.new("RGB", (w * cols, h * rows), (30, 30, 30))
        for i, (label, f) in enumerate(items[k:k + n]):
            im = Image.open(f).convert("RGB").resize((w, h), Image.LANCZOS)
            d = ImageDraw.Draw(im); d.rectangle([0, 0, 8 + 7 * len(label), 16], fill=(0, 0, 0)); d.text((4, 3), label, fill=(255, 255, 0))
            sh.paste(im, (w * (i % cols), h * (i // cols)))
        sh.save(os.path.join(dst, f"{prefix}-{k // n + 1}.jpg"), quality=82)

long = os.path.join(out, "long.mp4")
tl = json.load(open(os.path.join(build, "timeline-long.json")))
first = [(f"{t}s", grab(long, t + 0.5, f"f{t:03d}")) for t in range(0, 61, 2)]
sheets(first, "first60", 3, 3, 640, 360)

ann = []
for si, s in enumerate(tl["scenes"]):
    st, du = s["start"], s["duration"]
    tag = s["type"] + (str(s.get("index", "")) if s["type"] == "step" else "") + ("b" if s.get("bonus") else "")
    if s["type"] == "hook" and s.get("chips"):
        for c in s["chips"]:
            if c.get("t") is not None: ann.append((f"{tag} chip {c['label']}"[:60], st + c["t"] + 1.5))
    if s["type"] == "step":
        for kind, off in (("ticks", 1.0), ("facts", 1.5), ("cards", 1.8), ("gags", 1.2), ("diagrams", 2.8)):
            for a in s.get(kind) or []:
                if a.get("t") is None: continue
                ann.append((f"{tag} {kind[:-1]} {a.get('shot')} {a.get('big') or a.get('label') or a.get('text') or a.get('mode') or a.get('pose') or ''}"[:60], st + a["t"] + off))
        ann.append((f"{tag} title", st + 1.5))
        ann.append((f"{tag} end/NEXT", st + du - 1.2))
    if s["type"] in ("youneed", "mistakes", "recap", "outro", "preroll"):
        ann.append((f"{tag} 1/3", st + du / 3)); ann.append((f"{tag} 2/3", st + du * 2 / 3)); ann.append((f"{tag} end", st + du - 1.0))
ann.sort(key=lambda x: x[1])
items = [(f"{int(t // 60)}:{int(t % 60):02d} {lab}", grab(long, t, f"a{i:03d}")) for i, (lab, t) in enumerate(ann)]
sheets(items, "annot", 3, 3, 640, 360)

sh = []
for name in ("short", "short2"):
    v = os.path.join(out, name + ".mp4")
    if not os.path.exists(v): continue
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v]))
    for i, t in enumerate([0.3, 1.5] + [d * k / 5 for k in (1.5, 2.5, 3.5)] + [d - 0.8]):
        sh.append((f"{name} {t:.1f}s/{d:.0f}s", grab(v, t, f"{name}{i}")))
sheets(sh, "shorts", 6, 2, 320, 568)
print(len(first), "images d'ouverture,", len(items), "annotations,", len(sh), "images de Shorts ;", f"durée {tl['totalSec'] / 60:.2f} min")
