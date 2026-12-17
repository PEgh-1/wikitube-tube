#!/usr/bin/env python3
"""Plans de l'épisode « How to Cook Fish ». Annotations dans cook_fish.notes.json."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-12-21-cook-fish"
K = "In a bright kitchen with a black gas range, a light oak wooden counter, a white subway-tile backsplash and a window: "
TAIL = ("Photorealistic photograph for a practical home cooking how-to video, soft natural daylight. Adult hands, rolled-up sleeves of a mustard yellow cotton shirt, "
        "only hands and forearms in the frame, no head, no face. 16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
PAN = "a black nonstick skillet"
RAW = "one small rectangular portion-size raw white fish fillet, about the size of a hand"
FISH = "one small rectangular portion-size white fish fillet, about the size of a hand"
COOK = "one small rectangular portion-size cooked white fish fillet, about the size of a hand"
HERO = (K + f"{COOK}, golden brown on top and opaque white where it flakes, lying in {PAN}, a hand lifting a flake of it with a metal fork, "
        "a lemon wedge beside the pan, three-quarter view.")
YOUNEED = ("Flat lay photographed from directly above on a light oak wooden surface, items neatly arranged with clear space between them: "
           "three small rectangular portion-size raw white fish fillets, each about the size of a hand, on a white plate, an empty black nonstick skillet, "
           "a plain glass bottle of pale golden cooking oil with no label, a wide flat metal fish spatula, a plain white roll of paper towels, "
           "a small bowl of coarse salt beside a small bowl of black pepper, and at the edge a metal dinner fork and one whole yellow lemon.")
MISTAKES = [
 K + f"{RAW}, covered in water droplets, being lowered by a hand into {PAN} on a burner that is turned off, no sizzle, no steam, the oil lying flat and still, close-up.",
 K + f"a flat metal spatula prying at {FISH}, which is torn, with half of it left stuck to the bottom of {PAN}, close-up.",
 K + f"{PAN} holding {FISH}, broken into several pieces, a flat metal spatula turning one of the pieces over, close-up.",
]
P = {
 # ---------- 1. Pat the fish dry (8 phrases) ----------
 1: [
  f"hands pressing a folded white paper towel onto {RAW}, on a white cutting board on the counter, close-up.",
  f"extreme close-up of {RAW}, on a white cutting board, its surface covered in small glistening water droplets.",
  f"a hand pressing a paper towel firmly down on one side of a fish fillet while the other hand turns over {RAW}, on a white cutting board.",
  f"a hand holding up a damp, crumpled white paper towel while the other hand tears a fresh sheet from a plain white roll, {RAW}, waiting on the cutting board below.",
  f"three small rectangular portion-size raw white fish fillets, each about the size of a hand, lying side by side on a white plate, a hand pointing at them.",
  f"a hand holding {RAW}, on its side between thumb and index finger to show that it is about one inch thick, a second fillet of the same thickness on the plate behind.",
  f"close-up of water splashing off {RAW}, held under a running kitchen tap, droplets flying onto the edge of the sink and the counter around it.",
  f"a cutting board with {RAW}, and beside it three small bowls: coarse salt, black pepper and red paprika, a hand reaching for the salt.",
 ],
 # ---------- 2. Season just before cooking (7 phrases) ----------
 2: [
  f"fingers sprinkling salt over {RAW}, on a white cutting board right beside the black gas range, close-up.",
  f"close-up of fingers holding a good pinch of coarse salt above {RAW}, a plain wooden pepper mill beside the board, black pepper flecks on the fish.",
  f"close-up of {RAW}, with salt crystals on its surface and tiny beads of water forming around the crystals.",
  f"a hand sprinkling salt from high above {RAW}, the grains falling in an even shower across the fish, on a white cutting board.",
  f"fingers sprinkling red paprika over {RAW}, a small bowl of garlic powder beside the cutting board.",
  f"a halved yellow lemon and a small bunch of fresh green parsley on a small white plate set aside at the edge of the counter, {RAW}, seasoned on the cutting board beside it.",
  f"{PAN} on the black gas range, a hand reaching for the burner knob, the seasoned fillets waiting on a white plate beside the range.",
 ],
 # ---------- 3. Heat the pan and the oil (8 phrases) ----------
 3: [
  f"a hand turning the knob of the gas range, {PAN} sitting empty over a medium blue gas flame.",
  f"a hand tipping a metal tablespoon of pale golden oil from a plain glass bottle with no label into {PAN} on the gas range.",
  f"a hand tilting {PAN} so the oil spreads in a thin, even layer across the whole bottom of the pan.",
  f"close-up of a thin layer of oil shimmering with fine ripples as it flows across the bottom of {PAN} over a blue gas flame.",
  f"a flat metal spatula trying to lift {FISH}, whose pale underside is glued to the bottom of {PAN} with flat, still oil, no sizzle, close-up.",
  f"a hand lifting {PAN} a little above the gas burner, thin wisps of grey smoke rising from the oil in the pan.",
  f"a wide flat metal fish spatula and an empty white plate set beside {PAN} on the gas range, a hand reaching for the plate.",
  f"a hand holding {RAW}, above {PAN} of shimmering oil, about to lay it in, the fillet tilted away from the cook.",
 ],
 # ---------- 4. Lay it away from you (8 phrases) ----------
 4: [
  f"a hand lowering {RAW}, into {PAN} of shimmering oil, the far end of the fillet touching the pan first, tilted away from the cook.",
  f"close-up of a hand holding {RAW}, low and very close to the oil in {PAN}, lowering it gently.",
  f"close-up of {FISH}, in {PAN}, small lively oil bubbles sizzling all around its edges.",
  f"close-up of {RAW}, lying in {PAN} of flat, still oil, no bubbles, no steam, completely silent.",
  f"seen from above, two fish fillets lying in {PAN} with clear space between them, a fingertip pointing at the gap.",
  f"two fish fillets sizzling in {PAN} on the gas range, two more raw fillets waiting on a white plate beside the range.",
  f"a flat metal spatula nudging a fillet into place in {PAN}, the other hand held well back from the pan, no fingers near the oil.",
  f"two fish fillets sizzling in {PAN} on the gas range, both hands resting on the counter edge, waiting.",
 ],
 # ---------- 5. Leave it alone (9 phrases) ----------
 5: [
  f"{FISH}, cooking untouched in {PAN} on the gas range, a hand setting a flat metal spatula down on a small white plate on the counter beside the range.",
  f"{FISH}, cooking in {PAN} on the gas range, a small round kitchen timer with a plain blank face on the counter beside the range.",
  f"low side view close-up of {FISH}, cooking in {PAN}, a thin golden brown crust forming along the bottom edge where it touches the pan.",
  f"close-up of a flat metal spatula sliding easily under {COOK}, with a golden crust, the whole fillet lifting off {PAN} in one piece.",
  f"a flat metal spatula pushing {FISH}, around in {PAN}, the fish tearing into flakes and pieces separating in the oil, close-up.",
  f"low side view close-up of {FISH}, cooking in {PAN}, the camera level with the side of the fillet, a thin band of opaque white at the very bottom, the rest still see-through and glossy gray, nothing touching the fish.",
  f"low side view close-up of {FISH}, cooking in {PAN}, the lower half of its side opaque white and the upper half still see-through and glossy gray, a clear line between the two.",
  f"the corner of a flat metal spatula gently nudging the edge of {FISH}, cooking in {PAN}, the fillet not moving, close-up.",
  f"a hand holding a wide, thin metal spatula ready in the air above {PAN} holding {FISH}, beside the gas range.",
 ],
 # ---------- 6. Flip it once (8 phrases) ----------
 6: [
  f"a wide, thin metal spatula sliding under {FISH}, in {PAN} and turning it over, the golden crust coming into view.",
  f"a wide, thin metal spatula lifting {COOK}, whole and intact a little above {PAN}, in one smooth move.",
  f"close-up of {COOK}, just flipped in {PAN}, the top golden brown and crisp.",
  f"{COOK}, cooking on its second side in {PAN}, golden side up, a small round kitchen timer with a plain blank face on the counter beside the range.",
  f"low side view close-up of {COOK}, in {PAN}, golden on top, its side opaque white all the way up.",
  f"a hand tilting {PAN} and spooning foaming butter over {COOK}, a halved yellow lemon being squeezed above it.",
  f"{PAN} holding {FISH}, torn into three pieces, a flat metal spatula turning one of the pieces over again, close-up.",
  f"a hand moving {PAN} holding {COOK}, golden side up, from the lit burner onto an unlit burner of the gas range, a metal fork waiting on the counter.",
 ],
 # ---------- 7. Check that it's cooked (8 phrases) ----------
 7: [
  f"{COOK}, golden side up in {PAN} off the heat, a hand picking up a metal fork from the counter beside the range.",
  f"close-up of the tines of a metal fork pressing gently into the thickest part of {COOK}, in {PAN}.",
  "macro close-up of a metal fork separating large moist flakes of cooked white fish, the flesh opaque white all the way through.",
  f"close-up of a metal fork opening the middle of {COOK}, in {PAN}, the center still glossy and see-through gray, the outer part opaque white.",
  f"a hand pushing the thin metal probe of an instant-read thermometer with a plain blank display sideways into the thickest part of {COOK}, in {PAN}.",
  f"close-up of the thin metal probe of an instant-read thermometer with a plain blank display inserted into the center of the side of {COOK}.",
  f"a flat metal spatula sliding {COOK}, golden side up, onto a warm white plate beside {PAN}.",
  f"a white plate holding {COOK}, with a lemon wedge on the counter, a small round kitchen timer with a plain blank face beside it, a hand sliding the plate toward an open refrigerator.",
 ],
 # ---------- 8. Bonus : au four (6 phrases) ----------
 8: [
  f"a hand sliding a baking sheet lined with parchment paper holding {RAW}, into an open oven.",
  f"a hand turning the temperature knob of the oven, the oven light on, a plain blank display, the open oven door below.",
  f"{RAW}, patted dry and seasoned on a baking sheet lined with parchment paper, a hand brushing a little oil on top with a small pastry brush.",
  f"a baking sheet with two white fish fillets inside the lit oven seen through the oven door glass, a small round kitchen timer with a plain blank face on the counter beside the oven.",
  f"a metal fork pressing into the thickest part of {COOK}, on a baking sheet, the flesh opaque and flaking, close-up.",
  f"{COOK}, on a white plate with a lemon wedge and green beans, both hands resting beside the plate.",
 ],
 # ---------- 9. Bonus : dépannage (5 phrases) ----------
 9: [
  f"four small white plates lined up on the wooden counter: one with a torn fish fillet, one with a fillet broken into pieces, one with a pale dry chalky fillet and one with a fresh raw fillet.",
  f"a flat metal spatula stopped at the edge of {FISH}, still stuck to the bottom of {PAN}, the hand holding back and waiting, close-up.",
  f"a wide flat metal spatula lifting {COOK}, whole and intact from {PAN}, golden on top, close-up.",
  f"a hand pulling {PAN} off the burner, holding {COOK}, pale, dry and chalky, in the pan.",
  f"a hand holding a small white plate with {RAW}, toward the camera, the other hand waving gently over the plate, no head visible.",
 ],
 # ---------- 10. Bonus : choisir et décongeler (6 phrases) ----------
 10: [
  f"a hand gently pressing {RAW}, on a white plate, the flesh firm, moist and glossy.",
  f"a plain unlabeled clear freezer bag of frozen white fish fillets lying on the wooden counter.",
  f"a hand placing a white plate holding a bag of frozen white fish fillets on a shelf inside an open refrigerator.",
  f"a sealed clear bag of white fish fillets submerged in a bowl of cold water in the kitchen sink, a hand holding the bag under the surface.",
  f"one small rectangular portion-size frozen white fish fillet, about the size of a hand, in a clear bag lying on the counter in a small puddle of water, a hand raised flat in a stop gesture.",
  f"a hand patting {FISH}, thawed, dry with a white paper towel on a cutting board, close-up.",
 ],
 # ---------- 11. Bonus : conserver (5 phrases) ----------
 11: [
  f"{COOK}, cooling on a white plate on the wooden counter, a hand bringing an empty clear glass container with its lid next to the plate.",
  f"a hand placing a closed clear glass container holding cooked white fish on a shelf inside an open refrigerator.",
  f"a hand taking a closed clear glass container holding cooked white fish out of an open refrigerator, shelves with fresh vegetables behind.",
  f"a metal fork flaking cold cooked white fish over a bowl of green salad with rice and cucumber on the wooden counter, close-up.",
  f"a hand placing a lid on {PAN} containing cooked white fish over a very low blue gas flame, light steam escaping under the lid.",
 ],
}
P = {i: [(p if p.startswith("macro close-up") else K + p) for p in lst] for i, lst in P.items()}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "cook_fish.notes.json", "that make fish stick and fall apart", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
