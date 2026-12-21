#!/usr/bin/env python3
"""Plans de l'épisode « How to Cook Sirloin Steak ». Annotations dans cook_sirloin.notes.json."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-12-22-cook-sirloin-steak"
K = "In a bright kitchen with a black gas range, a light oak wooden counter, a white subway-tile backsplash and a window: "
TAIL = ("Photorealistic photograph for a practical home cooking how-to video, soft natural daylight. Adult hands, rolled-up sleeves of a dark green cotton shirt, "
        "only hands and forearms in the frame, no head, no face. 16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
PAN = "a black cast iron skillet"
RAW = "one thick boneless sirloin steak about one and a half inches thick with a strip of fat along one edge"
SEAR = RAW + ", seared with a deep brown crust"
THIN = "one thin boneless sirloin steak about half an inch thick with a strip of fat along one edge"
HERO = (K + f"{SEAR}, sliced into thin slices across the grain on a wooden cutting board, juicy pink center, "
        f"{PAN} with melted butter and a sprig of thyme beside the board, three-quarter view.")
YOUNEED = ("Flat lay photographed from directly above on a light oak wooden surface, items neatly arranged with clear space between them: "
           f"{RAW}, on a white plate, a black cast iron skillet, a plain glass bottle of pale golden cooking oil with no label, "
           "a pair of metal kitchen tongs, an instant-read thermometer with a plain blank display, a small bowl of coarse salt beside a small bowl of black pepper, "
           "and at the edge a plain white roll of paper towels, a block of butter, two garlic cloves and a sprig of fresh thyme.")
MISTAKES = [
 K + f"{RAW}, covered in water droplets, lying in {PAN} on a burner that is turned off, the oil flat and still, white steam rising from the wet meat, close-up.",
 K + f"a sharp knife cutting into {SEAR}, on a wooden cutting board straight out of the pan, a puddle of red juices running out across the board, close-up.",
 K + f"a sharp knife cutting a long strip along the lines of the grain of {SEAR}, on a wooden cutting board, the strip stringy with long fibers, close-up.",
]
P = {
 # ---------- 1. Pick and dry the steak (8 phrases) ----------
 1: [
  f"a hand holding {RAW}, on its side between thumb and index finger to show how thick it is, on a white cutting board.",
  f"close-up of {RAW}, on a white cutting board, a fingertip pointing at the strip of fat along one edge.",
  f"{THIN}, gray and dry, overcooked in {PAN} on the gas range, close-up.",
  f"a hand taking a white plate holding {RAW}, out of an open refrigerator, a small round kitchen timer with a plain blank face on the counter beside it.",
  f"hands pressing a folded white paper towel onto the top of {RAW}, on a white cutting board, close-up.",
  f"extreme close-up of {RAW}, on a white cutting board, its surface covered in small glistening water droplets.",
  f"close-up of {RAW}, held under a running kitchen tap, droplets splashing onto the edge of the sink and the counter around it.",
  f"a white cutting board with {RAW}, dry, and beside it three small bowls: coarse salt, black pepper and garlic powder, a hand reaching for the salt.",
 ],
 # ---------- 2. Season both sides generously (7 phrases) ----------
 2: [
  f"fingers sprinkling coarse salt over {RAW}, on a white cutting board, salt on the top and along the edges, close-up.",
  f"close-up of fingers holding a good pinch of coarse salt above {RAW}, a plain wooden pepper mill beside the board, black pepper flecks on the steak.",
  f"a hand lifting one edge of {RAW}, to show its bare unseasoned underside while the top is covered in salt and pepper, on a white cutting board.",
  f"a hand sprinkling salt from high above {RAW}, the grains falling in an even shower across the steak, on a white cutting board.",
  f"{RAW}, lying in {PAN}, loose grains of salt and pepper that fell off the steak scattered on the bottom of the pan around it, close-up.",
  f"fingertips pressing black pepper and salt lightly into the surface of {RAW}, on a white cutting board, close-up.",
  f"fingers sprinkling garlic powder over {RAW}, a small bunch of fresh thyme on a small white plate beside the cutting board.",
 ],
 # ---------- 3. Heat the cast iron skillet (8 phrases) ----------
 3: [
  f"a hand turning the knob of the gas range, {PAN} sitting empty over a medium blue gas flame, a small round kitchen timer with a plain blank face on the counter beside the range.",
  f"{PAN} sitting empty over a blue gas flame, both hands resting on the counter edge, waiting, a faint heat shimmer above the pan.",
  f"a hand tilting {PAN} over the gas flame so a tablespoon of pale golden oil from a plain glass bottle with no label spreads in a thin layer across the bottom.",
  f"close-up of a thin layer of oil shimmering with fine ripples in {PAN} over a blue gas flame, one thin wisp of smoke rising.",
  f"a hand in a plain gray oven mitt lifting {PAN} a little above the gas burner, thick gray smoke rising from the oil in the pan.",
  f"close-up of {RAW}, lying in {PAN} of flat, still oil, no bubbles, no steam, its underside pale gray, completely silent.",
  f"a hand in a plain gray oven mitt gripping the handle of {PAN}, on the gas range.",
  f"a hand holding {RAW}, above {PAN} of shimmering oil, about to lay it in, the steak tilted away from the cook.",
 ],
 # ---------- 4. Sear without moving it (7 phrases) ----------
 4: [
  f"metal tongs lowering {RAW}, into {PAN} of shimmering oil, the far end of the steak touching the pan first, tilted away from the cook.",
  f"close-up of {RAW}, in {PAN}, small lively oil bubbles sizzling all around its edges, a little steam.",
  f"{RAW}, cooking untouched in {PAN} on the gas range, a flat metal spatula and tongs laid down on a small white plate beside the range, both hands resting on the counter edge.",
  f"{RAW}, cooking in {PAN} on the gas range, a small round kitchen timer with a plain blank face on the counter beside the range.",
  f"metal tongs pulling at {RAW}, in {PAN}, its crust tearing, torn brown bits stuck to the bottom of the pan, close-up.",
  f"a flat metal spatula pressing down hard on {RAW}, in {PAN}, juices squeezing out and bubbling around the meat, close-up.",
  f"metal tongs lifting one corner of {RAW}, in {PAN}, to show a deep brown crust on the underside, close-up.",
 ],
 # ---------- 5. Flip once and baste with butter (8 phrases) ----------
 5: [
  f"metal tongs turning over {SEAR}, in {PAN}, the deep brown seared side now facing up.",
  f"{SEAR}, deep brown side up in {PAN} on the gas range, a small round kitchen timer with a plain blank face on the counter beside the range.",
  f"a hand adding a piece of butter, two crushed garlic cloves and a few sprigs of fresh thyme to {PAN} beside {SEAR}, the butter starting to melt.",
  f"a hand in a plain gray oven mitt tilting {PAN}, the other hand spooning foaming melted butter over {SEAR}.",
  f"close-up of foaming butter with garlic and thyme glistening on the surface of {SEAR}, in {PAN}.",
  f"metal tongs holding {SEAR}, upright on its fatty edge in {PAN}, the strip of fat turning golden.",
  f"a hand turning down the knob of the gas burner, {PAN} holding {SEAR}, thin wisps of smoke rising from the butter.",
  f"{SEAR}, resting on a white plate on the counter, a hand picking up an instant-read thermometer with a plain blank display.",
 ],
 # ---------- 6. Check the temperature (8 phrases) ----------
 6: [
  f"a hand in a plain gray oven mitt moving {PAN} holding {SEAR}, from the lit burner onto an unlit burner of the gas range, an instant-read thermometer waiting on the counter.",
  f"a hand pushing the thin metal probe of an instant-read thermometer with a plain blank display sideways into the middle of the side of {SEAR}.",
  f"close-up of the thin metal probe of an instant-read thermometer with a plain blank display inserted into the thickest part of {SEAR}, a small round kitchen timer with a plain blank face on the board beside it.",
  f"two thin slices of cooked sirloin on a white plate side by side: the left slice pink in the middle, the right slice evenly cooked through, light brown.",
  f"{SEAR}, cut open on a wooden cutting board, the inside gray-brown and dry, no juices, close-up.",
  f"a knife cutting into the middle of {SEAR}, on a wooden cutting board, red juices running out across the board, close-up.",
  f"metal tongs lifting {SEAR}, out of {PAN} onto a wooden cutting board, the pan beside it with light steam rising.",
  f"{SEAR}, on a wooden cutting board, a small round kitchen timer with a plain blank face beside it, both hands resting on the counter edge, waiting.",
 ],
 # ---------- 7. Rest, then slice across the grain (8 phrases) ----------
 7: [
  f"{SEAR}, resting on a wooden cutting board, a hand setting a small round kitchen timer with a plain blank face beside the board.",
  f"close-up of {SEAR}, resting on a wooden cutting board, juices glistening on its surface, an instant-read thermometer with a plain blank display standing in its side.",
  f"a knife slicing {SEAR}, right out of the pan, a puddle of red juices spreading across the wooden cutting board and running off its edge.",
  f"close-up of the cut end of a cooked sirloin steak on a wooden cutting board, thin parallel lines of muscle fiber running left to right, a fingertip tracing along them.",
  f"a sharp knife slicing across the lines of the grain of cooked sirloin, on a wooden cutting board, making thin slices.",
  f"a fork lifting one thin slice of cooked sirloin, short fibers visible on the cut face, a pink juicy center, close-up.",
  f"a sharp knife cutting a long strip along the lines of the grain of cooked sirloin, a hand holding up the stringy strip with a fork, close-up.",
  f"a hand pouring juices from the wooden cutting board over thin slices of cooked sirloin fanned out on a white plate.",
 ],
 # ---------- 8. Bonus : au four (6 phrases) ----------
 8: [
  f"{SEAR}, in {PAN}, on the counter beside a lit oven with its door closed, a plain gray oven mitt lying beside the pan.",
  f"a hand turning the temperature knob of the oven, the oven light on, a plain blank display, the open oven door below.",
  f"{RAW}, searing in {PAN} on the gas range, a small round kitchen timer with a plain blank face on the counter beside the range.",
  f"a hand in a plain gray oven mitt sliding {PAN} holding {SEAR}, onto the rack of an open oven.",
  f"a hand pushing the thin metal probe of an instant-read thermometer with a plain blank display into the thickest part of {SEAR}, in {PAN} just out of the oven.",
  f"a plain gray oven mitt resting on the handle of {PAN} holding {SEAR}, on the counter beside the oven.",
 ],
 # ---------- 9. Bonus : dépannage (5 phrases) ----------
 9: [
  f"four small white plates lined up on the wooden counter: one with a tough chewy slice of steak, one with a gray steak, one with a pale bland steak and one with a juicy pink slice.",
  f"a knife cutting a long strip of cooked sirloin along the grain on a wooden cutting board, a fork pulling the tough chewy strip, close-up.",
  f"{RAW}, gray and steamed, lying in {PAN}, water droplets on the meat, no crust, close-up.",
  f"a hand sprinkling a generous pinch of coarse salt over both sides of {RAW}, on a white cutting board, close-up.",
  f"a hand turning on the extractor fan above the gas range, {PAN} holding {SEAR}, light smoke rising and a small bottle of pale golden oil with no label beside the range.",
 ],
 # ---------- 10. Bonus : choisir et décongeler (6 phrases) ----------
 10: [
  f"a hand gently pressing {RAW}, on a white plate, the meat firm and an even thickness from end to end.",
  f"a plain unlabeled clear freezer bag holding a frozen boneless sirloin steak with a strip of fat along one edge, lying on the wooden counter.",
  f"a hand placing a white plate holding {RAW}, in a clear bag, on a shelf inside an open refrigerator.",
  f"a sealed clear bag holding {RAW}, submerged in a bowl of cold water in the kitchen sink, a hand holding the bag under the surface.",
  f"{RAW}, in a clear bag lying on the counter in a small puddle of water, a hand raised flat in a stop gesture.",
  f"a hand patting {RAW}, thawed, dry with a white paper towel on a cutting board, close-up.",
 ],
 # ---------- 11. Bonus : conserver (5 phrases) ----------
 11: [
  f"{SEAR}, cooling on a white plate on the wooden counter, a hand bringing an empty clear glass container with its lid next to the plate.",
  f"a hand placing a closed clear glass container holding slices of cooked steak on a shelf inside an open refrigerator.",
  f"a hand taking a closed clear glass container holding slices of cooked steak out of an open refrigerator, shelves with fresh vegetables behind.",
  f"a fork lifting cold thin slices of cooked sirloin over a bowl of green salad with rice and cucumber on the wooden counter, close-up.",
  f"a hand placing a lid on {PAN} containing thin slices of cooked sirloin over a very low blue gas flame, light steam escaping under the lid.",
 ],
}
P = {i: [K + p for p in lst] for i, lst in P.items()}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "cook_sirloin.notes.json", "that make sirloin tough and chewy", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
