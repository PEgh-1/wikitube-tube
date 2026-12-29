# WikiTUBE — produire et programmer un épisode (procédure validée le 21/11/2026)

Branche de travail : `test-gemini-web` (pas `main`). Fichiers vérifiés : branche `release-assets`. Rien n'est automatique : sans cette procédure, la chaîne s'arrête quand le stock est épuisé.

Rythme décidé : 1 long par jour à 17 h 30 (Paris), son Short à 18 h, un 2e Short à 12 h 30 (alternance « tip » / « mistake »). Garder au moins 3 jours programmés d'avance. Ordre des sujets : formats photo (maison, cuisine) d'abord ; voir la fiche mémoire WikiTUBE.

## 0. Ouverture v3 (validée le 22/11/2026) — à respecter dans chaque script
Objectif : première étape avant 0 min 55 (elle arrivait à 1 min 36). `data/brand.json` → `"opening": "v3"`.
- `hook` : 40 à 50 mots. Problème, enjeu, promesse (« Seven steps… »), puis « Stay for step N: … » (N = une vraie étape clé, l'affirmation doit être tenue dans cette étape). Aucune phrase creuse.
- `hookWords` : 3 ou 4 mots forts de l'accroche, dans l'ordre du texte, pas dans la première phrase (le titre est à l'écran).
- `intro` : 45 à 55 mots, les consignes de sécurité restent. Les mots `on` des encarts du schéma doivent y figurer, sinon l'encart disparaît.
- `youNeedNarration` : 25 à 32 mots, les objets dans l'ordre de `youNeed`.
- Accroche « bande-annonce » (v4, `"hookStyle": "trailer"`), automatique et calée sur la voix : 1. le problème (image d'erreur n° 1, zoom par à-coups, titre) ; 2. le résultat à la 2e phrase (panoramique filé) ; 3. une carte par étape dès que la voix dit le nombre (« Seven steps ») ; 4. la carte de l'étape annoncée, floutée, sur « Stay for step N ». Le script doit donc garder cet ordre : problème, 2e phrase courte, nombre d'étapes, « Stay for step N ». `hookWords` n'est plus affiché.
- Signature : virgule d'une seconde (pastille W + début du jingle) entre l'accroche et l'intro ; la baseline est dite sur la première photo. La signature complète reste en fin de vidéo.
- Relances : l'étiquette « NEXT » de fin d'étape est automatique. Dans le script, une étape sur deux se termine par une phrase qui annonce la suite ; à écrire avant le plan d'images (une image par phrase).
- Short : l'écran final renvoie au long (« FULL VIDEO », lien en première ligne de la description). Après programmation, renseigner la « vidéo associée » du Short dans YouTube Studio (impossible par l'API).

## 1. Plan d'images (`scripts/tools/episodes/<sujet>.py`)
- Modèle : `glass_stovetop.py`, `chicken_breast.py`, `oven_door_glass.py` (une image par phrase via `_auto.pair`).
- `TAIL` fixe le décor et la tenue (une couleur de chemise par épisode, mains seules, pas de visage, « No text, no letters… »).
- Lire le script phrase par phrase et vérifier que l'image n° j illustre bien la phrase n° j (erreur classique : décalage d'un cran).
- `python3 scripts/tools/episodes/<sujet>.py` écrit `data/shots/<id>/shots.json` et `/tmp/<id>-missing.json`.

## 2. Annotations (`<sujet>.notes.json`)
- `extras.intro` : schéma + 5 encarts, dans l'ordre où les mots sont dits dans l'intro.
- Par étape : `ticks`, `facts` (chiffres dits par la voix uniquement), `cards` (« Avoid » = chose à ne pas faire, jamais une consigne positive), `gags`, `diagrams`. Le mot `on` doit être dans la phrase du plan.
- Ne jamais mettre une flèche ou un cercle sur un plan qui porte aussi un schéma (le panneau les coupe).
- Coordonnées des flèches : fractions de l'image d'origine. Les relever sur l'image recadrée, pas sur une image de la vidéo (le travelling décale tout).
- Schéma animé dédié dans `src/components/stage.tsx` (voir `GlassCooktop`, `ChickenPan`, `OvenDoor`), à déclarer dans `DIAGRAMS`.
- 2e Short : champ `short2` dans `data/queue/<id>.json` + image verticale `short2-hook.jpg`.

## 3. Images Gemini (navigateur Playwright du PC, compte pierreeloi.web, sans API)
- Ouvrir son propre onglet. Pour chaque image : `https://gemini.google.com/app`, saisir `Generate an image: <prompt> <TAIL>`, attendre `img.image.loaded`, bouton « taille réelle », `download.saveAs` vers `C:\Users\pierr\Desktop\CLAUDE\wikitube-shots\<sujet>\<nom>.jpg`.
- Environ 20 s par image. L'appel dépasse le délai de réponse (80 s) mais continue sur le PC : suivre l'avancement en listant le dossier, relancer seulement les fichiers manquants.
- Le dossier `wikitube-shots` doit être connecté à la session pour rapatrier les fichiers (une demande d'accès automatique peut être refusée : le dire à Pierre-Éloi).
- Recadrer en 1920×1080 (image verticale : 1296×2322), faire des planches-contact et regarder chaque image ; refaire celles qui contredisent la phrase.
- Clips animés (« Créer une vidéo ») : 2 par jour au plus ; le quota peut être déjà consommé, auquel cas l'épisode part sans clip.

## 4. Rendu (GitHub Actions)
- `gh workflow run daily.yml --ref test-gemini-web -f date=<date de l'épisode> -f skip_upload=true` (19 min environ ; la voix est en cache quand on relance). `-f only=long` pour ne refaire que le long.
- Les artefacts ne sont pas téléchargeables depuis le cloud : `gh workflow run preview-branch.yml --ref test-gemini-web -f run_id=<id>` une fois le rendu terminé, puis cloner la branche `preview` (elle est écrasée à chaque fois).

## 5. Contrôle (obligatoire avant toute programmation)
- `qc.json` : `passed: true`, durée 8 à 10 min, −14 LUFS.
- Extraire une image à chaque encart, flèche et schéma (instants lus dans `timeline-long.json`) + 6 images par Short. Vérifier : aucun texte superposé ou coupé, flèches sur la bonne cible, les 60 premières secondes image par image (une toutes les 2 s : plans de l'accroche, étiquette « Stay for step N », virgule, schéma), l'étiquette « NEXT » de chaque fin d'étape, titre d'ouverture non masqué par la mascotte (40 caractères au plus, champ `title` de l'épisode).
- Corriger, relancer `only=long`, recontrôler les endroits modifiés.

## 6. Titre et miniature
- Titre YouTube (`metadata.title`) : « How to + requête exacte (enjeu) », 2 ou 3 variantes notées avec `vidiq_score_title`, garder la meilleure.
- Miniature : entrée dans `publish/thumbs.json` + photo dans `public/thumbs/`, `node scripts/tools/thumbpro.mjs --only <mot>`, la regarder.

## 7. Programmation
- Copier dans `release-assets` : `<id>/out/` (long.mp4.part-*, short.mp4, short2.mp4, long.en.srt, short.en.srt, thumbnail.jpg = miniature ThumbPro) et `<id>/build/` (metadata.json, qc.json). Pousser.
- Ajouter `{ "id", "publishAt": "<jour>T16:30:00Z", "short2At": "<jour>T11:30:00Z" }` à `publish/queue.json` et pousser : le workflow « Mise en ligne des épisodes vérifiés » programme les trois vidéos.
- Vérifier `data/published.json` et, côté YouTube, les trois vidéos en privé avec leur date (vidIQ `vidiq_user_videos`, statut `private`).

## 8. Raccourcis ajoutés le 25/11/2026
- Lot d'images Gemini sans saisie manuelle : `python3 scripts/tools/episodes/<sujet>.py` puis copier `/tmp/<id>-missing.json` dans `scripts/tools/gemini-batches/<id>.json`, pousser, et lancer dans Playwright une boucle qui lit ce fichier sur raw.githubusercontent.com (une image par passage : `gemini.google.com/app`, saisie, `img.image.loaded`, bouton « taille réelle », `download.saveAs`). La boucle tourne seule sur le PC ; suivre l'état dans `page.context().__wkst`.
- Rapatriement : recadrer et archiver sur le PC (`device_bash` : `convert … -resize 1920x1080^ -gravity center -extent 1920x1080`, puis `tar`) et ne rapatrier que l'archive.
- Scènes d'extérieur : ne pas réutiliser le `TAIL` d'intérieur, sinon Gemini colle la pièce derrière le mur. Écrire un `TAIL` « Fully outdoors… no interior room visible ».
- Miniature hors GitHub Actions : `REMOTION_BROWSER_EXECUTABLE=/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell node scripts/tools/thumbpro.mjs --only <mot>`.
- `title` de l'épisode : 40 caractères au plus, sinon le titre d'ouverture passe sur trois lignes. `short` (dans les notes) : la liste des plans du Short, sinon les images ne correspondent pas aux étapes.
- Ne pas lancer deux rendus `daily.yml` en même temps ; attendre `completed` avant `preview-branch.yml`.
- Studio WikiTube : profil Playwright b (le profil c est sur la chaîne YouQwiz).

## 9. Raccourcis ajoutés le 26/11/2026
- Quota d'images Gemini : la génération s'est arrêtée vers 275 images dans la matinée (« I can create more images as soon as your limit resets »). Compter 3 épisodes complets par jour au plus ; deux onglets en parallèle fonctionnent (environ 35 s par image chacun), pas besoin d'un troisième.
- Boucle de lot : `ctx.__wkst` (`queue` = [[fichier du lot, dossier]], `done`, `errors`, `stop`). Les images verticales vont dans un lot séparé `<id>-short2.json` avec `tail` vide (le `tail` du lot principal impose le 16:9).
- Recadrage et planches-contact sur le PC : `python3 ~/mnt/wikitube-shots/_gen/crop.py <dossier> <nom>` écrit `_gen/<nom>/` (1920×1080, vertical 1296×2322, planches `_sheet-N.jpg`) et `_gen/<nom>.tar` à rapatrier.
- Branche `release-assets` : ne pas la cloner en entier (plusieurs Go). `git clone --depth 1 --filter=blob:none --no-checkout -b release-assets …`, `git sparse-checkout set <id>`, copier, `git add --sparse <id>`, pousser.
- `gh` ne marche pas dans le cloud : lancer `daily.yml` et `preview-branch.yml` avec l'outil GitHub (actions_run_trigger). Un rendu dure 14 à 18 min.
- Le 5e encart de l'intro ne s'affiche pas si son mot `on` est dans la dernière seconde de l'intro (vu sur pâtes et bijoux) : choisir un mot plus tôt.
- Épisode MacBook terminé et programmé le 03/12 (images finies le 27/11, quota Gemini revenu le lendemain matin). Plus rien en attente au 27/11.
- Bijoux en argent : `youneed.jpg` (étiquette de la boîte d'aluminium effacée à la main), `step-4-7.jpg` (recadrage de 4-3) et `short2-hook.jpg` (recadrage vertical de 7-7) sont des retouches faute de quota, originaux dans `wikitube-shots/silver` et `silver-fix`.
- 27/11 : fermeture éclair (04/12) et astuces de cuisine (05/12, premier épisode à 8 étapes : mosaïque et récap corrects) programmés. Si le PC perd le réseau, la boucle Gemini note les fichiers en erreur dans `ctx.__wkst.errors` : la relancer sur cette liste. L'état d'un rendu se lit dans la liste des jobs (le statut du run reste parfois « in_progress » plusieurs minutes après la fin). Astuces de cuisine : nom de marque effacé sur `step-3-6.jpg` (intérieur du réfrigérateur).

## 10. Passage du 03/12/2026
- Programmés : bases de cuisine (06/12), intérieur du pare-brise (07/12), AirPods (08/12). File couverte jusqu'au 08/12 inclus.
- Poêle en fonte (`2026-11-03-clean-cast-iron-skillet`) : plan, annotations, schéma et lots prêts (`cast_iron.py`), mais le script n'a pas de sections bonus et fait environ 830 mots (5 à 6 min) : à allonger avant de générer les images. Le dossier `data/shots/<id>/` contient d'anciennes images de test (step-2-*, step-3-*) à écraser.
- Plans écrits en parallèle par des agents (un par épisode, brief commun) : 4 épisodes préparés en 5 min. Les nouveaux schémas (CookBasics, WindshieldHaze, EarbudClean, CastIronPan) n'ont pas de légende dans le dessin, le titre des notes suffit.
- Gemini, 03/12 : environ 220 images dans la matinée sans atteindre le quota, mais beaucoup de réponses « something went wrong » (3 essais par image dans la boucle, puis relance des fichiers en erreur). Refus fréquents : cigarette ou vapoteuse, poulet rôti « couvert d'une feuille » (écrire « foil tented over »). Images avec visage visible à refaire en demandant « seen from directly behind ».
- `gh api -X POST repos/PEgh-1/wikitube-tube/actions/workflows/daily.yml/dispatches -f ref=test-gemini-web -f 'inputs[date]=…' -f 'inputs[skip_upload]=true'` fonctionne depuis le cloud (idem `preview-branch.yml` avec `inputs[run_id]`). Attendre `completed` du job avant l'aperçu, sinon l'aperçu échoue.
- Texte choc des Shorts (`short.punch`) : pas de mot de plus de 9 lettres (« WINDSHIELD? » était coupé au bord) ; `short2.headline` : 22 caractères au plus.
- Encarts : choisir le mot `on` dans la première moitié de la phrase, sinon la carte déborde de 2 à 3 s sur l'image suivante.
- Contrôle : `qc.py` (planches « 60 premières secondes », une image par encart, Shorts) est à recréer depuis cette section si besoin : une image toutes les 2 s jusqu'à 60 s, puis `start + t + 1 à 2,5 s` pour chaque tick, fact, card, gag et diagram de `timeline-long.json`.

## 11. Décisions du 06/12/2026 (diagnostic de chaîne)
- Constat : taux de clic des longs à 1,6 % sur 28 jours (7 900 impressions), 87 % des spectateurs du fil Shorts passent au suivant. Doc « Diagnostic YouTube — WikiTube (06/12/2026) », id 1mxyQZRZ6zMrzEKMIxUdvR5Ss87cmtTfKeEvJlhgwfsc.
- Miniatures : gabarit plein cadre (`"layout": "full"` + `"full": { lines, position, side }` dans `publish/thumbs.json`) pour toutes les nouvelles vidéos : photo du résultat sur toute l'image, 2 lignes, mascotte de 185 px en bas à gauche, rien en bas à droite. Ancien gabarit (panneau corail) gardé pour mémoire, plus utilisé.
- Refaites le 06/12 : toilettes, anneau, vitre du four, fermeture éclair, pare-brise, AirPods (API, `publish/admin.json` → `thumbnails`). Steak et riz : test A/B YouTube ancien / nouveau (`publish/ab/`).
- Cadence : 3 longs par semaine (lundi, mercredi, vendredi 17 h 30), 2 vidéos d'avance. Sujets : deux tiers de cuisine (« how to cook… »), un tiers de sujets à faible concurrence, ménage en dernier.
- Shorts : 2 par jour, tous les deux en contre-intuition (« Stop… », « Don't… », « … isn't … »), 15 à 20 s. Le format « astuce de Wiki » est abandonné.
- Relever le taux de clic à J+2 de chaque long ; sous 3 %, changer titre ou miniature.

## 12. Passage du 07/12/2026
- Cadence appliquée : celle du §11 (3 longs par semaine, lundi, mercredi, vendredi 17 h 30, 2 vidéos d'avance), pas celle de l'en-tête. Programmés : œufs durs (`2026-12-17-boil-eggs-easy-to-peel`) le vendredi 11/12, saumon à la poêle (`2026-12-16-cook-salmon-in-a-pan`) le lundi 14/12. Prochain jour libre : mercredi 16/12.
- `data/queue` ne contient plus de sujet cuisine : les deux épisodes ont été écrits ce jour (un agent par épisode : script, plan, annotations, schéma `SalmonPan` / `EggPot`). Restent en file : poêle en fonte (à allonger), sujets tech, jardin, nœuds.
- Quota Gemini du 07/12 : environ 63 images par fenêtre de 5 h (« Limite atteinte. Réinitialisation : HH:MM »), bien moins que les 220 à 275 de novembre. Un épisode demande 80 images : lancer UN lot à la fois, dans l'ordre de priorité (deux lots en parallèle = deux épisodes incomplets). Deux épisodes = trois fenêtres (9 h, 13 h 14, 18 h 14).
- Boucle Gemini : bouton « Télécharger l'image en taille réelle » (`button[aria-label*="taille réelle"]`), état dans `ctx.__wkst.loops.<nom>` ; suivre l'avancement avec `device_bash` (`ls` du dossier) plutôt qu'avec Playwright, dont chaque réponse liste tous les téléchargements.
- Contrôle : `python3 scripts/tools/qc.py <out de l'épisode> <build de l'épisode> <sortie>` écrit les planches (60 premières secondes, une image par encart / schéma / étiquette NEXT, Shorts). L'aperçu `preview` est écrasé à chaque fois : garder le clone local du premier rendu si on relance `only=long` (les Shorts et les SRT viennent du premier rendu, `only=long` ne produit ni `qc.json` ni Shorts).
- Schémas : ne pas placer de légende sur le trajet d'un objet animé (la cuillère croisait « Then lower the eggs in gently ») ; le titre des notes ne doit pas répéter la légende du dessin.
- Images : Gemini dessine volontiers un filet entier ou change de poêle ; écrire « one small rectangular portion-size fillet, about the size of a hand » et « shiny stainless steel skillet » dans chaque prompt de gros plan.
- Scripts : la fin dit « we publish new how-tos every week » et « See you in the next one » (plus « every single day » ni « See you tomorrow »).
- Non fait : les 8 Shorts autonomes « Stop… / Don't… » par semaine (pas de format dans le dépôt), la « vidéo associée » des Shorts dans Studio, le relevé du taux de clic à J+2.
- Piège `release-assets` (07/12) : avec le clone partiel du §9, vérifier AVANT de pousser que `git ls-tree --name-only HEAD | wc -l` compte bien tous les épisodes. Si l'index est vide au moment du commit, le commit retire tous les autres dossiers de la pointe de la branche et la mise en ligne échoue (`ENOENT …/build`). Réparation sans rien renvoyer : `(git ls-tree <dernier bon commit>; git ls-tree HEAD) | sort -k4 -u | git mktree --missing`, puis `git commit-tree <arbre> -p HEAD -p <dernier bon commit>` (les deux parents sont nécessaires, sinon git renvoie 3 Go) et pousser ce commit.
- Le workflow de mise en ligne ne se relance que par une modification de `publish/queue.json`.

## 13. Passage du 10/12/2026
- Programmé : chou (`2026-12-18-cook-cabbage`, « How to Cook Cabbage 3 Easy Ways (No Mush, No Smell) », vidIQ 93 contre 87 et 89) le mercredi 16/12. Sujet tiré du Doc « sujets à faible concurrence » (45 400 recherches, concurrence 20). Prochain jour libre : vendredi 18/12. Candidats cuisine du même Doc : cook fish (70 500 / 30), sweet potatoes in air fryer (19 500 / 14), quinoa (22 500 / 35, en hausse), sirloin steak (25 200 / 29).
- Dossier `wikitube-shots` : pas connecté au départ de la tâche planifiée, la demande d'accès (`device_request_folder_access`) a été accordée automatiquement.
- Gemini du 10/12 : 65 images avant « Limite atteinte » (réinitialisation 1 h plus tard), puis 21 de plus sans blocage. Deux onglets en parallèle ; une réponse « I seem to be encountering an error » bloque l'onglet jusqu'au délai : la boucle doit la détecter et relancer tout de suite.
- Les appels `sleep` lancés en parallèle dans une même réponse s'exécutent en même temps (ils ne s'additionnent pas).

## 14. Passage du 14/12/2026
- Programmé : patates douces à l'air fryer (`2026-12-19-cook-sweet-potatoes-air-fryer`, « How to Cook Sweet Potatoes in an Air Fryer (The Mistake That Makes Them Soggy) », vidIQ 97 contre 91 et 93) le vendredi 18/12. Prochain jour libre : lundi 21/12.
- Quinoa (`2026-12-20-cook-quinoa`) prêt sauf les images : script, plan, annotations, schéma `QuinoaPot` (jamais vu à l'écran), titre noté (« How to Cook Quinoa So It's Fluffy Every Time (Don't Skip the Rest) », 98 contre 88 et 97). 45 images sur 83 dans `wikitube-shots/quinoa` (lot + `-short2.json`) : relancer la boucle sur les fichiers manquants, recadrer, regarder, puis rendu, miniature (`publish/thumbs.json`), programmation le 21/12.
- Quota Gemini du 14/12 : 76 images puis « Limite atteinte » (réinitialisation 3 h plus tard), puis 54 dans la fenêtre suivante. Un épisode ne tient donc pas dans une fenêtre : pendant l'attente, mettre des images provisoires (copie d'un plan voisin) pour lancer un premier rendu et faire le contrôle, puis reprogrammer la session (`send_later`) à l'heure de réinitialisation et refaire un rendu complet avec les vraies images.
- Boucle Gemini : fonction `ctx.__wkst.startBatch(nom, [lots], dossier, [fichiers à sauter], nb d'onglets)` (voir le journal de la session) ; l'état `ctx.__wkst` est perdu quand le navigateur Playwright est relancé par une autre session, il faut alors la redéfinir. Les autres sessions utilisent les mêmes serveurs Playwright : `ctx.newPage()` n'y change pas l'onglet courant.
- Règle « aucun fait à l'écran qui ne soit dit » : relire aussi les légendes des schémas et les sous-titres des encarts d'intro écrits par les agents (corrigés ici : « oil helps them brown », « they cook unevenly »).
- La tâche planifiée dit encore « 1 long par jour, 4 jours d'avance » : c'est la cadence du §11 qui s'applique.

## 15. Passage du 17/12/2026
- Programmé : quinoa (`2026-12-20-cook-quinoa`) le lundi 21/12 (2e Short 12 h 30, long 17 h 30, Short 18 h). Prochain jour libre : mercredi 23/12.
- Gemini a changé son interface : le bouton « Télécharger l'image en taille réelle » n'existe plus. Nouveau chemin : survol de `img.image.loaded`, clic sur `generated-image button[aria-label="Plus d'options"]`, puis l'entrée de menu « Télécharger » (`.cdk-overlay-container button:has-text("Télécharger")`), toujours en 2688×1512. L'ancienne boucle a brûlé une quinzaine de générations avant d'être arrêtée : la boucle doit s'arrêter dès qu'un téléchargement échoue 3 fois (c'est le cas de la nouvelle `startBatch`, à redéfinir si `ctx.__wkst` est perdu : voir le journal de la session du 17/12).
- Quota du 17/12 : limite atteinte après une cinquantaine de générations (dont 14 perdues), réinitialisation à 13 h 14.
- Quinoa : `step-3-3.jpg` et `step-3-5.jpg` sont des recadrages de `step-3-2` et `step-3-4` (les images Gemini montraient du quinoa cuit et une poêle en fonte ; originaux dans `wikitube-shots/quinoa`, recadrages dans `quinoa-fix`).
- Schéma `QuinoaPot` : les légendes des modes `toast` et `simmer` passaient sur les ondes de chaleur (illisibles) ; elles sont maintenant au-dessus de la casserole. Règle : aucune légende de schéma à y > 500 quand le mode affiche `<Heat>`.
- `release-assets` : le piège du §12 s'est reproduit (index vide après `sparse-checkout set`). Méthode sûre : faire le commit local, puis `T=$((git ls-tree origin/release-assets; git ls-tree HEAD) | sort -k4 -u | git mktree --missing)`, `C=$(git commit-tree $T -p origin/release-assets -m …)`, vérifier `git ls-tree --name-only $C | wc -l`, et `git push origin $C:refs/heads/release-assets`. Ne jamais lancer `git diff --stat` dans ce clone (il télécharge tous les fichiers).
- Poisson (`2026-12-21-cook-fish`, « how to cook fish », 70 500 recherches, concurrence 30) : script, plan, annotations, schéma `FishPan` et lots Gemini écrits par un agent, PAS encore relus ni rendus. À faire avant programmation : relire les faits (145 °F, 2 heures, 3 à 4 jours, décongélation), vérifier chaque encart contre sa phrase, noter 3 titres avec vidIQ, miniature. Durée estimée proche de 8 min : ajouter une quarantaine de mots si le contrôle échoue. Images à générer dans `wikitube-shots/fish` (84).
- Poisson, 17/12 après-midi : 54 images sur 84 dans `wikitube-shots/fish` (fenêtre de 13 h 14, limite atteinte ensuite). Restent `step-7-2` à `step-11-5` et `short2-hook.jpg` (30 fichiers) : relancer `startBatch` en sautant les fichiers présents. Images pas encore regardées.

## 16. Passage du 21/12/2026
- Programmé : poisson (`2026-12-21-cook-fish`, « How to Cook Fish So It Doesn't Stick or Fall Apart (Don't Move It) », vidIQ 98 contre 98 et 96) le mercredi 23/12 (2e Short 12 h 30, long 17 h 30, Short 18 h). Durée 9 min 10, −14,0 LUFS. `step-4-8.jpg` refaite (la première montrait un poisson avec la peau ; original dans `wikitube-shots/fish`, nouvelle version dans `fish-fix`), long rendu une 2e fois (`only=long`). Prochain jour libre : vendredi 25/12.
- Faux-filet (`2026-12-22-cook-sirloin-steak`, « how to cook sirloin steak », suite du steak d'après le Doc « sujets à faible concurrence ») : script (1 266 mots), plan (81 images + `short2-hook.jpg`), annotations, schéma `SirloinPan` et lots Gemini écrits par un agent, script relu (faits USDA : 145 °F + 3 min de repos, 2 heures, 3 à 4 jours). PAS encore rendu. Titres à noter avec vidIQ : « How to Cook Sirloin Steak So It's Juicy, Not Tough (Slice It Right) », « … in a Cast Iron Skillet (Juicy, Never Tough) », « … Tender and Juicy (Don't Skip the Rest) ». À vérifier à l'image : étape 6 (la tranche rosée de la phrase « medium-rare »), étape 4 (le script dit « spatula » alors que l'outil est une pince). Miniature à faire.
- Images du faux-filet : 23 sur 82 dans `wikitube-shots/sirloin` (limite atteinte à 10 h 30, réinitialisation 12 h 14 ; 54 générations dans la fenêtre du matin, dont 31 pour le poisson). Relance à 12 h 17 : 50 images de plus en 30 min, puis limite atteinte de nouveau. État au 21/12 à 13 h : 73 images sur 82, pas encore regardées. Restent `step-10-4` à `step-11-5` (8 fichiers) et `short2-hook.jpg` : relancer `startBatch` en sautant les fichiers présents, puis recadrer (`crop.py sirloin sirloin-<date>`), regarder, rendre et programmer le vendredi 25/12.
- La boucle Gemini est maintenant dans le dépôt : `scripts/tools/gemini-loop.js` (à coller dans `browser_run_code_unsafe` de playwright-a, puis `W.startBatch(nom, [URL raw des lots], 'C:\\Users\\pierr\\Desktop\\CLAUDE\\wikitube-shots\\<dossier>', [fichiers présents], 2)`). Environ 1 image par minute à deux onglets ce jour-là.
- Dossier `wikitube-shots` : de nouveau non connecté au départ, accès accordé automatiquement par `device_request_folder_access`.
- L'horloge du conteneur cloud et les « minutes écoulées » affichées sont peu fiables : lire l'heure dans les réponses de l'API GitHub ou de `send_later`.

## 17. Passage du 24/12/2026
- Programmé : faux-filet (`2026-12-22-cook-sirloin-steak`, « How to Cook Sirloin Steak So It's Juicy, Not Tough (Slice It Right) », vidIQ 97 contre 96 et 96) le vendredi 25/12 (2e Short 12 h 30, long 17 h 30, Short 18 h). Durée 9 min 21, −14,0 LUFS, pic −1,8 dBTP. Prochain jour libre : lundi 28/12.
- Contrôle qualité en échec au premier rendu : pic à +0,7 dBTP après le mastering (loudnorm en mode linéaire avec un gain positif ne plafonne pas les pics). Correction : limiteur `alimiter=limit=0.79` ajouté après loudnorm dans `masterLoudness` (`scripts/lib/common.mjs`). Un rendu complet a été relancé (la voix est en cache).
- Miniature plein cadre : `position` et `zoom` se règlent dans le bloc `full` de `publish/thumbs.json` (ceux de la racine ne servent qu'à l'ancien gabarit). Écrire le fichier avec `indent=1` pour ne pas réécrire toutes les lignes.
- Pois à œil noir (`2026-12-23-cook-black-eyed-peas`, « how to cook black-eyed peas », sujet de saison du Nouvel An américain, choisi SANS donnée vidIQ : les candidats cuisine du Doc « sujets à faible concurrence » sont épuisés et la tâche n'autorise que 3 notes de titre par épisode) : script (1 262 mots, relu), plan (89 images + `short2-hook.jpg`), annotations, schéma `BlackEyedPeaPot` (`pea-pot`, fichier `src/components/diagrams/`), lots Gemini. 72 images sur 90 dans `wikitube-shots/peas`, regardées (recadrées dans `_gen/peas-1224`), aucune à refaire ; la casserole a parfois un manche long (toléré). « Limite atteinte » à 10 h 40, réinitialisation 15 h 14 : restent `step-9-2` à `step-11-5` et `short2-hook.jpg` (18 fichiers). Ensuite : rendu, contrôle, 3 titres vidIQ (« … (Tender and Creamy, Never Mushy) », « … So They're Never Hard (Don't Add This Too Early) », « … from Dry (No Soaking Needed) »), miniature (« CREAMY / NOT MUSHY »), programmation le lundi 28/12.
- Quota Gemini du 24/12 : 81 générations (9 faux-filet + 72 pois) entre 10 h et 10 h 40, puis limite.
- Il faut de nouveaux sujets cuisine avec volume et concurrence vidIQ (une recherche de mots-clés = 5 crédits, non autorisée par la tâche planifiée) : à faire valider par Pierre-Éloi.
- 24/12, 15 h 20 : PC injoignable (pont déconnecté), donc ni Gemini ni `wikitube-shots`. Fait depuis le cloud pour les pois : titre retenu « How to Cook Black-Eyed Peas So They're Never Hard (Don't Add This Too Early) » (vidIQ 97 contre 87 et 87, les 3 notes sont consommées), miniature plein cadre faite (« CREAMY / NEVER HARD », `public/thumbs/peas.jpg`), et rendu de contrôle `51603271372` avec 18 images PROVISOIRES (liste dans `data/shots/2026-12-23-cook-black-eyed-peas/PLACEHOLDERS.txt` : `step-9-2` à `step-11-5` = copies de `step-9-1`, `short2-hook.jpg` = recadrage vertical de `mistake-3`). Contrôle passé (9 min 07, −14,0 LUFS, pic −2,0 dBTP) et planches regardées : ouverture, schéma `pea-pot` (6 modes), encarts, étiquettes NEXT, Shorts sans défaut. NE PAS PROGRAMMER ce rendu.
- Reste à faire dès que le PC répond : générer les 18 images (`startBatch` en sautant les 72 fichiers présents dans `wikitube-shots/peas`), les recadrer, les regarder, remplacer les provisoires, supprimer `PLACEHOLDERS.txt`, relancer un rendu complet, recontrôler de 6 min 15 à 7 min 45 (sections « Not working », « Serve it », « Keep it fresh ») et le 2e Short, puis `release-assets` et `publish/queue.json` (publishAt 2026-12-28T16:30:00Z, short2At 2026-12-28T11:30:00Z).

## 18. Passage du 28/12/2026
- Programmé : pois à œil noir (`2026-12-23-cook-black-eyed-peas`) le lundi 28/12 (2e Short 12 h 30, long 17 h 30, Short 18 h), vérifié côté YouTube (3 vidéos privées avec leur date). Les 18 images manquantes ont été générées à 11 h 10 (PC joignable), regardées, puis rendu complet `52273932736` : 9 min 07, −14,0 LUFS, pic −2,0 dBTP ; planches regardées (ouverture, 6 min 12 à 7 min 50, Shorts). Prochain jour libre : mercredi 30/12.
- Poêle en fonte (`2026-11-03-clean-cast-iron-skillet`) remise au gabarit par un agent, script relu : 1 290 mots, 7 étapes + 4 bonus (rouille, culottage au four 450–500 °F une heure, poêle collante, habitudes), « Stay for step five », plan de 100 images + `short2-hook.jpg`, annotations, lots Gemini. Titre retenu « How to Clean a Cast Iron Skillet (The Mistake That Makes It Rust) » (vidIQ 97 contre 94 et 90, les 3 notes sont consommées). Les anciennes images de test du dossier `data/shots` ont été retirées du dépôt.
- Images de la poêle : 32 sur 101 dans `wikitube-shots/castiron` (`hero` à `step-3-8`), pas encore regardées. « Limite atteinte » après 50 générations (18 pois + 32 poêle), réinitialisation à 14 h 14. Reste : `startBatch` en sautant les fichiers présents, recadrer (`crop.py castiron castiron-1228`), regarder (surveiller `step-1-8` savon, `step-8-7` poêle fissurée, `step-9-6` papier alu au four, `step-10-1` trois poêles), rendu, contrôle (le schéma `cast-iron-pan` n'a jamais été vu à l'écran : intro, étapes 4 et 6), miniature plein cadre, programmation le mercredi 30/12.
- Le navigateur playwright-a a été relancé deux fois par d'autres sessions pendant le passage : `ctx.__wkst` et les onglets Gemini sont perdus à chaque fois, il faut recoller `gemini-loop.js` et repartir de la liste des fichiers présents.
- `publish/thumbs/<id>.jpg` est la miniature ThumbPro à copier en `out/thumbnail.jpg` sur `release-assets`. Pour `release-assets`, le plus sûr est de construire le commit sans extraction : `git hash-object -w` sur chaque fichier, `git mktree` pour `out`, `build` et l'épisode, puis `(git ls-tree HEAD; ligne de l'épisode) | sort -k4 | git mktree --missing`, `git commit-tree`, vérifier le nombre de dossiers et pousser.
- Toujours à faire valider par Pierre-Éloi : nouveaux sujets cuisine avec données vidIQ (plus aucun en réserve après la poêle) et bilan du 31/12 (critère d'arrêt).
- 28/12, 14 h 17 : reprise impossible, le PC ne répond plus (pont déconnecté : ni Playwright ni `wikitube-shots`). Les 32 images de la poêle sont seulement sur le PC, donc aucun rendu possible depuis le cloud. Nouvelle reprise programmée à 16 h 30 ; si le PC reste éteint, le mercredi 30/12 ne sera pas couvert avant le passage du jeudi 31/12.
- 28/12 à 16 h 30 et 29/12 à 9 h 30 : PC toujours injoignable (pont déconnecté), aucune reprise possible. Le mercredi 30/12 n'est pas couvert ; plus de reprise programmée, le passage du jeudi 31/12 reprend la poêle en fonte (32 images sur 101 dans `wikitube-shots/castiron`, tout le reste est prêt dans le dépôt) pour le vendredi 01/01.
