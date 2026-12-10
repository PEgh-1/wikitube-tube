#!/usr/bin/env python3
"""Plans de l'épisode « How to Cook Cabbage ». Annotations dans cook_cabbage.notes.json."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-12-18-cook-cabbage"
K = "In a cozy farmhouse kitchen with a black gas range, a white marble counter, a cream tile backsplash and a window: "
TAIL = ("Photorealistic photograph for a practical home cooking how-to video, soft natural daylight. Adult hands, rolled-up sleeves of a dusty-rose pink cotton shirt, "
        "only hands and forearms in the frame, no head, no face. 16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
HERO = (K + "a white plate holding one roasted wedge of green cabbage with deep golden brown crisp edges beside a small pile of golden sautéed cabbage ribbons, a lemon wedge on the plate, "
        "a hand lifting a piece with a fork, three-quarter view.")
YOUNEED = ("Flat lay photographed from directly above on a light marble surface, items neatly arranged with clear space between them: one whole head of green cabbage, "
           "a large chef's knife with a black handle, an empty plain metal baking sheet, an empty shiny stainless steel skillet, a large empty stainless steel pot, "
           "a plain glass bottle of oil with no label, a small bowl of coarse salt, and one whole yellow lemon.")
MISTAKES = [
 K + "a large stainless steel pot of cloudy water holding a limp, dull grey-green, mushy pile of overcooked cabbage, steam rising, a hand holding a ladle above it, close-up.",
 K + "a plain metal baking sheet crammed with cabbage wedges touching and overlapping, pale and soggy with no browning, steam rising from the tray, close-up.",
 K + "a plain metal baking sheet with roasted cabbage that has fallen apart into loose, limp, separate leaves, no wedge shape left, a hand holding a spatula over it.",
]
P = {
 1: [
  K + "a hand lifting one large head of green cabbage from a woven basket on the marble counter, a second head waiting in the basket.",
  K + "close-up of a head of green cabbage with tight, crisp, glossy pale-green leaves and no blemishes, a hand resting on top of it.",
  K + "two heads of green cabbage side by side on the marble counter, one tight and round, the other loose and floppy with dull, dried outer leaves, a hand pointing at the loose one.",
  K + "a hand pulling a few loose outer leaves off a head of green cabbage, the leaves lying on the counter beside a small bowl.",
  K + "a whole head of green cabbage sitting dry on the marble counter, a hand raised flat in a stop gesture, the kitchen sink and tap behind it.",
  K + "a hand rinsing one cut quarter of green cabbage under a thin stream of tap water at the sink, the rest of the dry cabbage head waiting on the counter.",
  K + "a large chef's knife with a black handle beside a wooden cutting board with a damp folded kitchen towel underneath it, a head of green cabbage behind.",
  K + "one medium head of green cabbage on the counter beside a stack of four white plates.",
  K + "a hand placing a head of green cabbage on a wooden cutting board, a large chef's knife waiting beside it.",
 ],
 2: [
  K + "a large chef's knife cutting straight down through the middle of a head of green cabbage standing upright on a wooden cutting board, the pale layered inside just starting to show.",
  K + "four wedges of green cabbage in a row on a wooden cutting board, each wedge with its pale core at the base, a hand holding the knife behind them.",
  K + "close-up of one green cabbage wedge standing on a wooden board, the pale core at its base holding the layered leaves together, a fingertip touching the core.",
  K + "four green cabbage wedges with the core attached, lined up on a plain metal baking sheet, ready for the oven.",
  K + "a knife making a small angled cut to remove the pale core from a green cabbage wedge lying flat on a wooden board, a small triangle of core coming away.",
  K + "a pile of thin even ribbons of green cabbage on a wooden cutting board, a large knife lying beside them.",
  K + "on the marble counter, a baking sheet of cabbage wedges on the left and a bowl of thin green cabbage ribbons on the right, an empty skillet between them on the range.",
  K + "close-up of a hand with fingertips curled under holding a cabbage wedge steady while a knife slices it into thin ribbons, the knuckles guiding the blade.",
  K + "a hand holding a plain metal baking sheet of green cabbage wedges in front of an open oven, the oven light on.",
 ],
 3: [
  K + "a hand turning the temperature knob of a black oven, the inside of the oven lit and empty with a metal rack.",
  K + "a silicone brush brushing golden oil onto the cut face of a green cabbage wedge on a baking sheet, a small bowl of coarse salt and a pepper mill beside it.",
  K + "seen from above, four green cabbage wedges laid cut side down on a plain metal baking sheet with a hand's width of space between each one.",
  K + "a hand using tongs to turn a roasting cabbage wedge over on the baking sheet, its underside deep golden brown, the open oven behind.",
  K + "a small knife sliding easily into the core of a roasted cabbage wedge with deep brown crisp edges, close-up.",
  K + "a baking sheet crammed with cabbage wedges touching and overlapping, pale and soft with no browning, steam rising, close-up.",
  K + "a few loose, dark-edged crispy cabbage leaves on a baking sheet beside a roasted wedge, close-up.",
  K + "hands in thick dark-grey oven gloves lifting a hot baking sheet of roasted cabbage wedges out of the open oven.",
  K + "a hand setting a baking sheet of golden roasted cabbage wedges on the black gas range beside a wide shiny stainless steel skillet.",
 ],
 4: [
  K + "a hand pouring oil from a small plain glass bottle with no label into a wide shiny stainless steel skillet on the black gas range, a blue flame under the pan.",
  K + "a hand tipping a bowl of thin green cabbage ribbons into a wide shiny stainless steel skillet of shimmering oil, close-up.",
  K + "a wide shiny stainless steel skillet heaped high with raw green cabbage ribbons, a second bowl of ribbons waiting beside the range.",
  K + "a hand sprinkling a pinch of coarse salt over green cabbage ribbons in a skillet, close-up from above.",
  K + "close-up of green cabbage ribbons in a shiny stainless steel skillet with golden brown patches at the edges, a wooden spoon resting on the rim of the pan.",
  K + "a wooden spoon stirring green cabbage ribbons in a shiny stainless steel skillet, steam rising, close-up.",
  K + "a wide shiny stainless steel skillet of soft cabbage ribbons with golden edges, finished, three-quarter view.",
  K + "a wide shiny stainless steel skillet crammed with a high mountain of pale cabbage ribbons, steam rising, no browning at all, close-up.",
  K + "a hand holding a small glass measuring cup of water above a skillet of golden cabbage ribbons.",
 ],
 5: [
  K + "a hand pouring a splash of water from a small glass measuring cup into a skillet of golden cabbage ribbons, a puff of steam rising.",
  K + "a hand placing a glass lid onto the wide skillet of cabbage on the gas range, the flame turned low.",
  K + "a small round kitchen timer with a plain blank face on the marble counter beside the covered skillet, steam fogging the glass lid.",
  K + "close-up of cabbage ribbons in the skillet with thick pale ribs softening and browned edges, a little steam rising.",
  K + "a hand lifting the glass lid from the skillet while a wooden spoon stirs the cabbage, steam rising.",
  K + "a hand adding a spoonful of water from a tablespoon into the side of a skillet of cabbage that looks a little dry.",
  K + "a fork lifting a soft cabbage ribbon, the thick pale rib bending easily over the tines, close-up.",
  K + "a hand sprinkling a pinch of salt over cooked cabbage in the skillet, a small fork holding a taste of cabbage beside it.",
  K + "a hand holding a glass lid by its handle at arm's length to the side, a big cloud of steam rising from the skillet, the hand far from the steam.",
 ],
 6: [
  K + "a large stainless steel pot of water starting to boil on the gas range, a wooden cutting board with chopped green cabbage beside it.",
  K + "a hand dropping a big pinch of coarse salt into a large stainless steel pot of water at a full rolling boil, steam rising.",
  K + "a hand tipping chopped green cabbage from a cutting board into a pot of boiling water, a small round kitchen timer with a plain blank face on the counter beside the range.",
  K + "a slotted spoon lifting bright green tender cabbage out of boiling water, close-up.",
  K + "bright green boiled cabbage in a steel colander in the sink, steam rising, a hand holding the colander handles.",
  K + "a pot of dull grey-green, limp, mushy overcooked cabbage in cloudy water, a hand waving over the pot as if fanning the smell away, no face visible.",
  K + "a fresh whole head of green cabbage on the counter beside a pot of dull grey overcooked cabbage, a hand pointing at the pot.",
  K + "a hand holding a steel colander of drained bright green cabbage over a white serving bowl, ready to season.",
 ],
 7: [
  K + "a hand sprinkling a pinch of salt over a pan of just-cooked golden cabbage, steam rising.",
  K + "a spoonful of butter melting on hot sautéed cabbage in a skillet, a hand holding a lemon half above it.",
  K + "a hand squeezing a lemon half over a skillet of cabbage, juice drops falling, close-up.",
  K + "a hand pouring a small splash of pale vinegar from a plain glass bottle with no label over a bowl of cooked cabbage.",
  K + "two wooden spoons tossing cooked cabbage in a large white serving bowl, the cabbage glossy with butter.",
  K + "a fork lifting a glossy piece of cooked cabbage over the serving bowl, close-up.",
  K + "small bowls on the marble counter holding chopped garlic, caraway seeds and crispy bacon bits, a hand reaching for the garlic.",
  K + "a hand setting a white plate of hot cooked cabbage with a lemon wedge on the marble counter, steam rising.",
  K + "a skillet of cooked cabbage left sitting on the cooling range, limp and darker, no steam, a hand reaching to take the pan away.",
 ],
 8: [
  K + "a white plate holding a pale, mushy pile of overcooked cabbage beside a golden roasted cabbage wedge, close-up.",
  K + "a hand turning up the gas flame under a wide shiny stainless steel skillet of cabbage ribbons.",
  K + "a hand turning the dial of a small round kitchen timer with a plain blank face beside a pot of boiling cabbage on the range.",
  K + "a hand squeezing a lemon half over a plate of pale cooked cabbage, a small bowl of salt beside it.",
  K + "a knife cutting into the center of a roasted cabbage wedge showing a firm, pale, still-hard core, close-up.",
  K + "a roasted cabbage wedge that has fallen apart into loose leaves on a baking sheet next to an intact wedge.",
 ],
 9: [
  K + "a whole head of green cabbage in the middle of the marble counter with three small empty white plates arranged around it.",
  K + "a roasted cabbage wedge with crisp brown edges on a white plate, close-up.",
  K + "a white plate of golden sautéed cabbage ribbons beside a bowl of noodles.",
  K + "a white bowl of simple soup with soft pale-green cabbage pieces, a ladle resting in the pot behind.",
  K + "a hand picking up a head of green cabbage from the counter, a baking sheet and a skillet already laid out beside it.",
  K + "two forks reaching for roasted cabbage wedges on a shared white plate.",
 ],
 10: [
  K + "a whole head of green cabbage in the vegetable drawer of an open refrigerator.",
  K + "a dry head of green cabbage on the marble counter, a hand holding a dry folded kitchen towel, the sink behind with no water running.",
  K + "a hand wrapping the cut side of half a head of green cabbage tightly in clear plastic wrap.",
  K + "a hand pressing the lid closed on a clear glass airtight container of cooked cabbage on a refrigerator shelf.",
  K + "a hand stirring leftover cabbage in a hot shiny stainless steel skillet, the edges crisping.",
 ],
}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "cook_cabbage.notes.json", "that turn good cabbage soggy", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
