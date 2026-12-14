#!/usr/bin/env python3
"""Plans de l'épisode « How to Cook Quinoa ». Annotations dans cook_quinoa.notes.json."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-12-20-cook-quinoa"
K = "In a bright kitchen with a black gas range, a light oak wooden counter, a white subway-tile backsplash and a window: "
TAIL = ("Photorealistic photograph for a practical home cooking how-to video, soft natural daylight. Adult hands, rolled-up sleeves of a deep teal cotton shirt, "
        "only hands and forearms in the frame, no head, no face. 16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
POT = "a small stainless steel saucepan with a glass lid"
STR = "a fine-mesh metal strainer"
HERO = (K + "a white bowl of fluffy cooked white quinoa with every grain separate and tiny white tails showing, a lemon wedge beside the bowl, "
        "a hand lifting a bite with a fork, three-quarter view.")
YOUNEED = ("Flat lay photographed from directly above on a light oak wooden surface, items neatly arranged with clear space between them: a small bowl of dry white quinoa, "
           "a fine-mesh metal strainer, an empty small stainless steel saucepan with a glass lid, one metal dinner fork, a clear glass of water beside a small bowl of coarse salt, "
           "a plain glass bottle of olive oil with no label, and one whole yellow lemon.")
MISTAKES = [
 K + f"a hand tipping dry white quinoa straight from a plain unlabeled pouch into {POT} filled with water, {STR} left unused and dry on the counter beside it, close-up.",
 K + f"{POT}, lid off and resting on the counter, filled with wet, gluey, mushy white quinoa swimming in extra water, close-up.",
 K + f"{POT}, lid off, holding sticky clumped wet white quinoa, a hand lifting a heavy clump with a fork, close-up.",
]
P = {
 1: [
  f"a hand holding a metal one-cup measuring cup heaped with dry white quinoa above the counter, a plain glass jar of white quinoa beside it.",
  f"a hand leveling the top of a metal measuring cup full of dry white quinoa with the flat back of a butter knife, a few grains falling.",
  f"one metal measuring cup of dry white quinoa beside a large glass bowl holding three times as much fluffy cooked white quinoa, four small empty white bowls waiting behind them.",
  f"a larger stainless steel stockpot with a glass lid beside {POT} on the counter, a hand pointing at the larger pot.",
  f"a hand pressing the glass lid snugly onto the rim of {POT}, the lid fitting tightly.",
  f"a very wide shallow stainless steel pan with only a thin layer of water in it and a little steam rising, white quinoa spread thin across it, {POT} standing beside it for comparison, a hand pointing at the wide pan.",
  f"three small white bowls on the counter holding raw white quinoa, red quinoa and black quinoa, a hand reaching for the red one.",
  f"a hand holding {STR} over the kitchen sink, a bowl of white quinoa waiting beside the sink, the tap behind it.",
 ],
 2: [
  f"a hand tipping white quinoa from a metal measuring cup into {STR} held over the kitchen sink.",
  f"a regular steel colander with large holes in the sink, a few tiny white quinoa grains slipping through the holes, {STR} waiting beside it.",
  f"{STR} of white quinoa under a stream of cold running tap water, a hand's fingers stirring the grains.",
  f"close-up of white quinoa grains in {STR} with a thin frothy foam on the grains, a drop of foamy water dripping from the mesh.",
  f"a clear glass bowl under {STR} of white quinoa, the water in the bowl cloudy and foamy.",
  f"water running clear through {STR} of white quinoa into a clear glass bowl, the water in the bowl nearly transparent.",
  f"a hand shaking {STR} of rinsed white quinoa over the sink, drops of water flying off.",
  f"a plain unlabeled paper pouch of white quinoa on the counter beside {STR}, a hand holding the strainer ready.",
  f"{POT} on the black gas range with its lid resting on the counter beside it, {STR} of drained white quinoa waiting next to the range, a hand reaching for the burner knob.",
 ],
 3: [
  f"two small bowls on the counter, one with pale raw white quinoa and one with golden toasted white quinoa, a hand pointing at the golden one.",
  f"a hand tipping drained white quinoa from {STR} into the dry empty {POT} on the gas range, the lid resting on the counter, a medium blue flame.",
  f"close-up of damp white quinoa in a dry {POT}, lid off, tiny wisps of steam rising from the grains.",
  f"a wooden spoon stirring white quinoa in a dry {POT}, lid resting on the counter, a small round kitchen timer with a plain blank face beside the range.",
  f"close-up of white quinoa grains in a dry pan, dry and pale golden, a few grains popping up.",
  f"close-up of dark, burnt, over-toasted brown quinoa grains stuck at the bottom of {POT}, lid off, a wooden spoon resting in it.",
  f"a hand holding {STR} of plain untoasted white quinoa above {POT} filled with water, ready to go in.",
  f"a hand in a thick dark-grey oven glove gripping the handle of {POT} on the lit gas range, a wooden spoon in the other hand.",
  f"a hand holding a clear glass measuring jug of water beside {POT} holding toasted quinoa on the gas range, lid off.",
 ],
 4: [
  f"a hand pouring water from a clear glass measuring jug into {POT} holding white quinoa, the lid resting on the counter.",
  f"a metal measuring cup of dry white quinoa beside a clear glass measuring jug holding twice as much water, side by side on the counter.",
  f"close-up of firm, separate, distinct cooked white quinoa grains on a spoon, a clear glass measuring jug of water just under the two-cup level behind it.",
  f"a hand sprinkling a good pinch of coarse salt over the water and white quinoa in {POT}, lid off.",
  f"a hand pouring golden vegetable broth from a clear glass measuring jug into {POT} holding white quinoa, lid off.",
  f"a hand pouring water slowly from a clear glass jug into the hot {POT} on the lit range, water spitting and steam rising, the other hand held well back.",
  f"water at a full boil in {POT} with white quinoa swirling in it, lid off and resting on the counter, a high blue flame.",
  f"a hand lowering the glass lid onto {POT} on the gas range.",
 ],
 5: [
  f"a hand turning the gas burner knob down to a small low blue flame under {POT} with bubbling water and quinoa inside, lid off beside it.",
  f"a wooden spoon giving the quinoa one stir in the boiling {POT}, the other hand holding the glass lid ready above it.",
  f"{POT} on the gas range on a low flame, lid on and steam fogging the glass, a small round kitchen timer with a plain blank face beside it.",
  f"a wooden spoon resting on a spoon rest beside the range, away from the covered {POT} with its lid on, a hand pointing at the spoon rest.",
  f"a hand holding a small round kitchen timer with a plain blank face, the other hand reaching for the glass lid of {POT} on the range.",
  f"close-up of cooked white quinoa in {POT}, lid off, no water left, each translucent grain showing a tiny white curled tail.",
  f"extreme close-up of cooked white quinoa grains on a spoon, each grain with a small white curled tail separating from it.",
  f"{POT}, lid off, with a little water still pooled at the bottom among the quinoa, a hand about to put the lid back on.",
  f"a hand holding the glass lid of {POT} by its knob at arm's length to the side, a big cloud of steam rising from the pot, the hand far from the steam.",
  f"{POT} with its lid on, on the range with the flame turned off, steam fogging the glass, a small round kitchen timer with a plain blank face beside it.",
 ],
 6: [
  f"a hand turning the gas burner knob to off while the other hand, in a thick dark-grey oven glove, slides {POT} off the burner onto a wooden trivet.",
  f"{POT} with its lid on, resting on a wooden trivet on the counter, a small round kitchen timer with a plain blank face set beside it.",
  f"close-up of the glass lid of {POT} fogged with steam and droplets of condensation, the quinoa faintly visible below.",
  f"inside {POT}, lid off, a surface of firm, dry-looking, separate cooked white quinoa grains with tiny white tails, no wetness.",
  f"a hand lifting the glass lid off {POT} too early, a big puff of steam escaping, the quinoa underneath still wet and glossy.",
  f"a hand turning the dial of a small round kitchen timer with a plain blank face on the counter, beside {POT} with its lid on.",
  f"a hand chopping a cucumber on a wooden cutting board in the foreground, {POT} with its lid on resting on a wooden trivet behind.",
  f"a hand holding a metal fork above {POT} with its lid on, about to lift the lid.",
 ],
 7: [
  f"a hand lifting the glass lid off {POT}, the other hand holding a metal fork above the cooked white quinoa, steam rising.",
  f"close-up of a metal fork's tines lifting and separating fluffy cooked white quinoa grains inside {POT}.",
  f"a metal spoon pressing and crushing cooked white quinoa against the side of the pot, the grains sticky and flattened.",
  f"a metal fork lifting a small bite of fluffy white quinoa, a hand's fingers holding a pinch of salt above the pot.",
  f"a hand spooning fluffy white quinoa onto a white plate beside roasted vegetables and black beans.",
  f"a hand drizzling olive oil from a plain glass bottle with no label over a bowl of fluffy white quinoa, a halved yellow lemon waiting beside the bowl.",
  f"a bowl of cooked white quinoa sitting out on the counter, a small round kitchen timer with a plain blank face beside it, a hand pushing the bowl toward an open refrigerator.",
 ],
 8: [
  f"a clear glass measuring jug of water, {STR} and {POT} with its lid on, lined up side by side on the counter.",
  f"a white bowl of wet, gluey, mushy, clumped cooked white quinoa sitting in a puddle of water, close-up.",
  f"a spoon of cooked white quinoa with a dull faint foam beside {STR} held under the running tap for a long rinse.",
  f"a hand adding two spoonfuls of water into {POT} holding firm, crunchy-looking quinoa, the glass lid held ready in the other hand.",
  f"a hand tipping wet cooked white quinoa from the pot into {STR} over the kitchen sink, the pot standing warm on the range.",
  f"{POT}, lid off, with browned stuck-on quinoa on the bottom, a wooden spoon scraping it, the burner flame turned low.",
 ],
 9: [
  f"a white bowl of plain fluffy white quinoa in the middle of the counter, small bowls of chopped herbs, lemon halves and olive oil arranged around it.",
  f"a hand dropping a bay leaf into {POT} of broth and white quinoa, a garlic clove waiting on the counter.",
  f"a hand stirring chopped green herbs and lemon zest into a bowl of fluffy white quinoa, a plain glass bottle of olive oil with no label beside it.",
  f"a large bowl of cold quinoa salad with white quinoa, chopped cucumber, tomatoes and herbs, two wooden spoons tossing it.",
  f"a white plate with a bed of fluffy white quinoa topped with roasted vegetables, black beans and a fried egg.",
  f"a hand pointing at three small bowls of different quinoa dishes lined up on the counter.",
 ],
 10: [
  f"a hand spooning fluffy cooked white quinoa into a clear glass airtight container on the counter.",
  f"a hand placing a closed clear glass airtight container of cooked quinoa on a refrigerator shelf, the refrigerator door open.",
  f"a clear glass airtight container of cooked white quinoa on a refrigerator shelf beside other containers of leftovers.",
  f"a hand pressing the air out of a flat clear freezer bag of cooked quinoa laid flat on a tray in front of an open freezer drawer.",
  f"a hand adding a splash of water to cooked white quinoa in {POT} on the gas range, steam rising.",
  f"a sealed glass jar of dry white quinoa on a shelf inside an open kitchen cupboard.",
 ],
}
P = {i: [K + p for p in lst] for i, lst in P.items()}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "cook_quinoa.notes.json", "that turn good quinoa mushy", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
