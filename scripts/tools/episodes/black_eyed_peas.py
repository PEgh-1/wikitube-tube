#!/usr/bin/env python3
"""Plans de l'épisode « How to Cook Black-Eyed Peas ». Annotations dans black_eyed_peas.notes.json."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-12-23-cook-black-eyed-peas"
K = "In a bright kitchen with a black gas range, a light oak wooden counter, a white subway-tile backsplash and a window: "
TAIL = ("Photorealistic photograph for a practical home cooking how-to video, soft natural daylight. Adult hands, rolled-up sleeves of a rust orange cotton shirt, "
        "only hands and forearms in the frame, no head, no face. 16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
POT = "a medium stainless steel pot"
DRY = "dry black-eyed peas (small cream-colored dried beans, each with one black spot)"
WET = "soaked black-eyed peas (plump cream-colored beans, each with one black spot)"
COOK = "cooked black-eyed peas (soft beige beans, each with one dark spot)"
HERO = (K + f"a white bowl of tender creamy {COOK} topped with sliced green onion, next to {POT} full of the same peas with a wooden spoon in it, three-quarter view.")
YOUNEED = ("Flat lay photographed from directly above on a light oak wooden surface, items neatly arranged with clear space between them: "
           f"a white bowl of {DRY}, an empty medium stainless steel pot with its lid beside it, a metal colander, a whole yellow onion and a head of garlic, "
           "a clear glass measuring jug of golden vegetable broth with a completely blank side, a small bowl of coarse salt beside a small bowl of black pepper, "
           "and at the edge two dried bay leaves.")
MISTAKES = [
 K + f"a hand pouring {DRY} straight from a plain bowl into {POT}, a few small gray pebbles clearly visible among the peas as they fall, close-up.",
 K + f"{POT} on the gas range with a high blue flame, the broth boiling violently with big splashing bubbles, split and broken {COOK} tossed at the surface, close-up.",
 K + f"a hand pouring clear vinegar from a plain glass bottle with no label into {POT} of pale, still firm black-eyed peas in clear cooking water on the gas range, close-up.",
]
P = {
 # ---------- 1. Sort and rinse ----------
 1: [
  f"a hand pouring {DRY} from a plain bowl into a metal measuring cup standing on a small kitchen scale with a plain blank display on the counter.",
  f"{DRY} spread in one thin layer on a metal baking sheet, fingers picking a small gray pebble out from among them, close-up.",
  f"close-up of fingers pushing aside a few shriveled and broken dry beans and a little clump of soil at the edge of a metal baking sheet of {DRY}.",
  f"two hands tilting a metal baking sheet to pour {DRY} into a metal colander on the counter.",
  f"a metal colander of {DRY} held under a running kitchen tap over the sink, water streaming through it.",
  f"close-up of a hand stirring wet {DRY} around inside a metal colander under running water.",
  f"extreme close-up of one small gray pebble lying among {DRY}, about the same size as the peas.",
  f"a metal baking sheet with a tiny pile of pebbles and broken bits in one corner, a metal colander of rinsed black-eyed peas beside it, a hand resting on the colander.",
  f"a large clear glass bowl next to a metal colander of rinsed {DRY}, a hand reaching for a glass jug of water.",
 ],
 # ---------- 2. Soak or skip ----------
 2: [
  f"two bowls side by side on the counter, one with {DRY} and one with {WET} in water, a hand hovering between them.",
  f"a hand pouring cold water from a clear glass jug into a large clear glass bowl of {DRY}, plenty of water above the peas.",
  f"a hand placing a large clear glass bowl of black-eyed peas covered in water on a shelf inside an open refrigerator.",
  f"a hand tipping {DRY} from a bowl into {POT} on the gas range, a jug of water beside it.",
  f"{POT} on the gas range full of water and black-eyed peas at a full rolling boil, a small round kitchen timer with a plain blank face on the counter beside the range.",
  f"a hand in a plain gray oven mitt setting a stainless steel lid on {POT} on the gas range with the flame off, the knob turned off.",
  f"two hands in plain gray oven mitts pouring {WET} and their water from {POT} into a metal colander in the sink, light steam.",
  f"two small white bowls side by side on the counter, one of small hard {DRY} and one of larger plump {WET}, close-up.",
 ],
 # ---------- 3. Build the flavor ----------
 3: [
  f"a hand placing {POT}, empty, on the black gas range, a chopping board with a whole onion and garlic beside it.",
  f"a hand pouring a metal tablespoon of pale golden oil into {POT} over a medium blue gas flame.",
  f"chopped white onion softening and turning translucent in {POT}, a hand stirring with a wooden spoon, close-up.",
  f"a hand adding finely minced garlic from a small white bowl into {POT} of softened onion.",
  f"close-up of minced garlic and onion just turning golden in {POT}, a hand stirring quickly with a wooden spoon.",
  f"a hand dropping one dried bay leaf into {POT} of softened onion, a small bowl of black pepper beside the range.",
  f"fingers sprinkling red smoked paprika from a small white bowl over the softened onion in {POT}.",
  f"a small white plate holding one smoked ham hock and a few strips of raw bacon on the counter beside {POT}, a hand reaching for the plate.",
  f"a hand holding a bowl of drained {WET} just above {POT} of softened onion on the gas range.",
 ],
 # ---------- 4. Liquid and boil ----------
 4: [
  f"a hand tipping a bowl of {WET} into {POT} with softened onion, a wooden spoon in the other hand.",
  f"a hand pouring golden vegetable broth from a clear glass measuring jug with a completely blank side into {POT} of black-eyed peas.",
  f"close-up looking into {POT}, black-eyed peas lying well below the surface of a clear golden broth, a wooden spoon standing in it to show the depth.",
  f"{POT} of black-eyed peas and broth on a high blue gas flame, starting to boil, steam rising.",
  f"pale foam rising high toward the rim of {POT} of boiling black-eyed peas, a hand reaching for the burner knob, close-up.",
  f"a hand skimming pale foam from the surface of {POT} of black-eyed peas with a large metal spoon.",
  f"a hand turning down the knob of the gas range, {POT} of black-eyed peas over a now low blue flame.",
  f"{POT} at a violent rolling boil with split black-eyed peas and loose skins swirling at the surface, close-up.",
 ],
 # ---------- 5. Simmer ----------
 5: [
  f"close-up of {POT} of black-eyed peas in broth barely simmering, only a few small bubbles breaking the surface.",
  f"a hand in a plain gray oven mitt setting a stainless steel lid slightly tilted on {POT} on the gas range, a thin wisp of steam escaping from the gap.",
  f"a hand stirring {POT} of simmering black-eyed peas with a wooden spoon, reaching right to the bottom.",
  f"a hand pouring hot water from a plain kettle into {POT} of simmering black-eyed peas.",
  f"{POT} with its lid tilted simmering on the gas range, a small round kitchen timer with a plain blank face on the counter beside the range.",
  f"a bowl of {DRY} on the counter in the foreground, {POT} with its lid tilted simmering behind it, a hand setting a small round kitchen timer with a plain blank face.",
  f"a clear unlabeled glass jar of older, dull and wrinkled {DRY} on the counter beside {POT}, a hand holding the jar.",
  f"a hand lifting a spoonful of {COOK} from {POT}, blowing steam visible, a small round kitchen timer with a plain blank face on the counter.",
  f"a small bowl of coarse salt and a plain glass bottle of vinegar with no label set beside {POT} on the gas range, a hand reaching for the salt.",
 ],
 # ---------- 6. Season ----------
 6: [
  f"a metal spoon holding a few tender {COOK} above {POT}, a small bowl of coarse salt ready beside the range.",
  f"a hand tipping a metal teaspoon of coarse salt into {POT} of black-eyed peas, a wooden spoon in the pot.",
  f"a hand lifting a wooden spoon of broth from {POT} of black-eyed peas to taste it, steam rising.",
  f"a small plate of chopped cooked smoked ham beside {POT} of black-eyed peas, a hand holding a small tasting spoon over the pot.",
  f"a plain glass bottle of vinegar with no label and two whole red tomatoes set apart at the far edge of the counter, a hand raised flat in front of them, {POT} on the range behind.",
  f"a hand holding two whole red tomatoes back away from {POT} of black-eyed peas, close-up.",
  f"a hand adding a small splash of vinegar from a metal tablespoon into {POT} of soft creamy {COOK}.",
  f"close-up of {COOK} glossy in their broth in {POT}, a wooden spoon stirring them.",
 ],
 # ---------- 7. Test, thicken, rest ----------
 7: [
  f"a hand lifting a tasting spoon with several {COOK} from different parts of {POT}.",
  f"macro close-up of fingers pressing one cooked black-eyed pea, its inside soft, smooth and creamy.",
  f"macro close-up of one black-eyed pea cut in half on a small white plate, a dry chalky white center clearly visible inside.",
  f"a hand lifting one bay leaf out of {POT} of creamy black-eyed peas with a metal spoon.",
  f"a hand mashing a spoonful of black-eyed peas with the back of a wooden spoon against the inside wall of {POT}.",
  f"a hand in a plain gray oven mitt moving {POT} from the burner to a wooden board on the counter.",
  f"close-up of thick creamy {COOK} in {POT} resting off the heat, a wooden spoon leaving a trail through the thick liquid.",
  f"a hand sprinkling sliced green onion and black pepper over a white bowl of {COOK}.",
 ],
 # ---------- 8. Bonus : viande fumée ----------
 8: [
  f"a smoked ham hock on a white plate beside {POT} of black-eyed peas, a hand holding the plate.",
  f"a hand lowering a smoked ham hock with tongs into {POT} of black-eyed peas and broth.",
  f"{POT} with its lid tilted simmering gently, the end of a smoked ham hock visible among the black-eyed peas.",
  f"two forks pulling shredded pink smoked ham off the bone on a wooden cutting board, {POT} beside the board.",
  f"chopped bacon browning and fully cooked in {POT} on the gas range, a wooden spoon stirring, close-up.",
  f"chopped onion softening with browned bacon pieces in a little fat in {POT}.",
  f"a hand holding a tasting spoon over {POT} of black-eyed peas with ham, a small bowl of salt untouched beside the range.",
 ],
 # ---------- 9. Bonus : dépannage ----------
 9: [
  f"three small white bowls in a row on the counter: one of firm whole black-eyed peas, one of mushy mashed black-eyed peas and one of black-eyed peas in thin watery broth.",
  f"a hand pouring hot water from a plain kettle into {POT} of firm black-eyed peas on a low flame.",
  f"a small bowl of dull, wrinkled old {DRY} next to a wall clock with a plain blank face, {POT} simmering behind.",
  f"a wooden spoon lifting very soft, broken, mushy black-eyed peas from {POT}, close-up.",
  f"a hand spreading mashed black-eyed peas on a slice of toasted bread on a white plate.",
  f"{POT} of black-eyed peas simmering without a lid, plenty of steam rising, the lid lying on the counter beside the range.",
  f"a hand adding a pinch of salt to {POT} of black-eyed peas, a metal spoon of vinegar in the other hand.",
 ],
 # ---------- 10. Bonus : servir ----------
 10: [
  f"a dinner table seen from above with a wide bowl of black-eyed peas, rice, greens and bread, two hands setting it down.",
  f"a hand ladling {COOK} with their liquid over a bowl of hot white rice.",
  f"a hand dipping a square piece of golden cornbread into the juices of a bowl of black-eyed peas.",
  f"a white plate of cooked green collard leaves beside a bowl of black-eyed peas, a hand holding a fork.",
  f"a hand sprinkling chopped fresh parsley over a bowl of black-eyed peas, a small plain bottle of red hot sauce with no label beside it.",
  f"a hand tossing drained cold black-eyed peas with diced tomato and cucumber in a clear glass salad bowl.",
 ],
 # ---------- 11. Bonus : conserver ----------
 11: [
  f"{POT} of black-eyed peas off the heat beside two empty shallow clear glass containers, a hand holding a ladle.",
  f"a hand placing a shallow closed clear glass container of black-eyed peas on a shelf inside an open refrigerator.",
  f"a hand taking a closed clear glass container of black-eyed peas out of an open refrigerator, fresh vegetables on the shelves.",
  f"a hand placing a sealed freezer container of black-eyed peas, not filled to the top, into an open freezer drawer.",
  f"a hand stirring black-eyed peas with a splash of water in {POT} over a low blue flame, steam rising.",
 ],
}
P = {i: [K + p for p in lst] for i, lst in P.items()}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "black_eyed_peas.notes.json", "that leave peas hard or mushy", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
