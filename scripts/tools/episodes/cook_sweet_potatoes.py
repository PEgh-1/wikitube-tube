#!/usr/bin/env python3
"""Plans de l'épisode « How to Cook Sweet Potatoes in an Air Fryer ». Annotations dans cook_sweet_potatoes.notes.json."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-12-19-cook-sweet-potatoes-air-fryer"
K = "In a cozy farmhouse kitchen with a black gas range, a white marble counter, a cream tile backsplash and a window: "
AF = "a black basket-style air fryer with a pull-out drawer"
SP = "orange-fleshed sweet potato"
TAIL = ("Photorealistic photograph for a practical home cooking how-to video, soft natural daylight. Adult hands, rolled-up sleeves of a chocolate-brown cotton shirt, "
        "only hands and forearms in the frame, no head, no face. 16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
HERO = (K + f"a white plate of golden crispy {SP} cubes with a few {SP} fries beside one halved baked {SP} showing its bright orange flesh, {AF} behind the plate, "
        "a hand lifting one cube with a fork, three-quarter view.")
YOUNEED = ("Flat lay photographed from directly above on a light marble surface, items neatly arranged with clear space between them: three whole sweet potatoes with copper-orange skin, "
           "a large chef's knife with a black handle on a small wooden cutting board, a vegetable brush and a stack of plain white paper towels, "
           f"{AF} with its drawer closed, an empty glass mixing bowl with a fork beside it, a plain glass bottle of oil with no label, a small bowl of coarse salt, a small bowl of red paprika, and a pair of metal tongs.")
MISTAKES = [
 K + f"seen from above, the basket of {AF} with its drawer pulled out, piled high with heaped, overlapping pale {SP} cubes that look soft and soggy, steam rising, close-up.",
 K + f"a clear glass bowl of wet, shiny {SP} cubes with water droplets on them and a puddle of water at the bottom, a hand pouring oil over them with no towel in sight, close-up.",
 K + f"a wooden cutting board with a messy mix of tiny thin slivers and big chunky pieces of {SP}, a hand holding a knife above them, close-up.",
]
P = {
 1: [
  K + "a hand pressing a fingertip on the smooth, tight, firm copper-orange skin of a sweet potato, no soft spots, close-up.",
  K + "four sweet potatoes of nearly the same size lined up in a row on the marble counter, a hand resting beside them.",
  K + f"a sweet potato cut in half on a wooden cutting board showing the bright {SP} flesh inside, a hand holding one half up, close-up.",
  K + "a wrinkled sweet potato with dark, sunken, soft patches lying beside a smooth firm one on the marble counter, a hand pushing the bad one aside.",
  K + "a hand scrubbing a sweet potato with a vegetable brush under cold running tap water in the kitchen sink.",
  K + "a clean sweet potato with its copper skin still on, sitting on a wooden cutting board, a hand pointing at the skin.",
  K + "a small paring knife cutting a tiny dark spot out of the skin of a sweet potato, close-up.",
  K + "a hand drying a clean sweet potato with a folded kitchen towel on the marble counter.",
  K + "a clean dry sweet potato on a wooden cutting board beside a large chef's knife with a black handle, ready to cut.",
 ],
 2: [
  K + f"a large chef's knife slicing a thin lengthwise slice off one side of a sweet potato on a wooden cutting board, the {SP} flesh showing, close-up.",
  K + f"neat, even cubes of {SP} on a wooden cutting board, a large chef's knife lying beside them, close-up.",
  K + f"long, even wedges of {SP} with the skin on, lined up on a wooden cutting board, a knife behind them.",
  K + f"thin, even sticks of {SP}, like fries, in a neat pile on a wooden cutting board, a hand placing one more stick on the pile.",
  K + f"on a wooden cutting board, a pile of identical {SP} cubes on the left and a messy mix of tiny slivers and big chunks on the right, a hand pointing at the messy pile.",
  K + f"close-up of a hand with fingertips curled under holding a sweet potato steady while a knife cuts it, the knuckles guiding the blade.",
  K + f"a hand sweeping {SP} cubes from a wooden cutting board into a large glass mixing bowl.",
  K + f"a large glass mixing bowl of {SP} cubes on the marble counter beside a stack of white paper towels, a plain glass bottle of oil with no label and a small bowl of coarse salt.",
 ],
 3: [
  K + f"a hand pressing a white paper towel onto {SP} cubes spread on a clean kitchen towel, patting them dry, close-up.",
  K + f"close-up of a handful of small bite-size {SP} cubes, each about as wide as a fingertip, on a clean white towel: the cubes on the left are wet and shiny with water droplets, the cubes on the right are dry and matte, a fingertip touching one cube for scale.",
  K + f"a hand holding a tablespoon of oil from a plain glass bottle with no label over {SP} cubes in a dry glass mixing bowl, pouring it over them.",
  K + f"two hands tossing {SP} cubes in a glass mixing bowl, the cubes glossy with a thin, even coat of oil, close-up.",
  K + f"a hand sprinkling red paprika and salt over {SP} cubes in a glass mixing bowl, a pepper mill beside the bowl.",
  K + f"a small bowl of pale garlic powder with a tiny spoon beside a glass mixing bowl of seasoned {SP} cubes.",
  K + f"a spoon tossing seasoned {SP} cubes in a glass mixing bowl, the cubes evenly coated with orange-red spice.",
  K + f"a small bowl of white sugar and a plain glass jar of syrup pushed to the far side of the marble counter, a hand raised flat in a stop gesture, a glass bowl of seasoned {SP} cubes in front.",
  K + f"a hand opening the pull-out drawer of {AF} on the marble counter, the empty perforated basket inside.",
 ],
 4: [
  K + f"a hand turning the dial of {AF} on the marble counter, the machine running, the drawer closed.",
  K + f"close-up of the empty, hot, shiny perforated basket inside the pull-out drawer of {AF}, a little heat shimmer rising, a hand holding the drawer handle.",
  K + f"seen from above, {SP} cubes in a single layer with small gaps between them in the basket of the pull-out drawer of {AF}.",
  K + f"seen from above, the basket of the pull-out drawer of {AF} piled high with heaped, overlapping {SP} cubes, steam rising from the pile.",
  K + f"two glass bowls of {SP} cubes on the marble counter beside {AF}, a hand taking the first bowl, the second bowl waiting.",
  K + f"a hand raised flat in a stop gesture above a full, heaped basket of {SP} cubes in the open pull-out drawer of {AF}.",
  K + f"on the marble counter, a white plate of golden crispy {SP} cubes on the left and a plate of pale, soft, limp {SP} cubes on the right, a hand pointing at the crispy plate.",
  K + f"a hand sliding the pull-out drawer of {AF} closed on the marble counter.",
  K + f"a closed {AF} on the marble counter, a hand pointing toward it, the kitchen window behind.",
 ],
 5: [
  K + f"a hand turning the dial of a small round kitchen timer with a plain blank face on the marble counter beside {AF}, the drawer closed.",
  K + f"close-up of thin {SP} fries in a single layer in the basket of the open pull-out drawer of {AF}, golden at the edges.",
  K + f"a hand holding the handle of the pull-out drawer of {AF} and shaking the basket so {SP} cubes tumble, the other hand holding metal tongs.",
  K + f"close-up of {SP} cubes in the basket of {AF}, some turned over to show golden brown undersides, a pair of tongs lifting one.",
  K + f"a hand pushing the pull-out drawer of {AF} back into the machine, a little steam escaping at the edge.",
  K + f"a fork piercing one golden {SP} cube in the basket of {AF}, close-up.",
  K + f"a fork sliding easily into a soft, golden {SP} cube, the bright orange flesh showing, close-up.",
  K + f"a hand holding a broken-open {SP} cube showing a firm, pale, slightly raw center above the basket of {AF}.",
  K + f"golden crispy {SP} fries and cubes spread on a white plate to cool, a little steam rising.",
  K + f"three whole medium sweet potatoes with copper-orange skin on the marble counter beside {AF}.",
 ],
 6: [
  K + "two medium sweet potatoes of the same size side by side on the marble counter, a hand resting beside them.",
  K + "a hand pricking a whole sweet potato all over with a fork on a wooden cutting board, small holes visible in the copper skin, close-up.",
  K + "a hand rubbing oil and coarse salt onto the skin of a whole sweet potato, the skin shiny, close-up.",
  K + f"seen from above, two whole oiled sweet potatoes lying in the basket of the open pull-out drawer of {AF} with space between them.",
  K + f"a hand using tongs to turn a whole sweet potato over in the basket of {AF}, the skin wrinkled and browning.",
  K + f"a small knife sliding into the middle of a whole baked sweet potato with no resistance, the skin wrinkled and dark, close-up.",
  K + f"metal tongs lifting a hot baked whole sweet potato out of the basket of {AF}, steam rising.",
  K + f"a hand slitting a baked sweet potato open lengthwise on a white plate, the bright {SP} flesh inside and steam rising.",
  K + f"a hand setting a white plate with a split baked {SP} and a spoonful of yogurt on the marble counter.",
 ],
 7: [
  K + f"a hand setting a white plate of hot crispy golden {SP} cubes on the marble counter, steam rising.",
  K + f"a hand squeezing a lime half over a plate of crispy {SP} fries and cubes, juice drops falling, a pinch of salt in the other hand.",
  K + f"a hand drizzling honey over a split baked {SP} topped with a small piece of melting butter.",
  K + f"two small bowls on the marble counter, one of ground cinnamon and one of red chili flakes, a hand reaching for the cinnamon beside a plate of {SP} cubes.",
  K + f"a hand dipping a golden {SP} fry into a small white bowl of creamy yogurt dip, a plate of fries beside it.",
  K + f"a hand holding a golden crispy {SP} cube on a fork in front of the plate, a small bowl of salt beside it.",
  K + f"the pull-out drawer of {AF} pulled out with limp, soft, pale {SP} cubes left sitting in the basket, a hand reaching to take the drawer away.",
 ],
 8: [
  K + f"a white plate of soft, pale, soggy {SP} cubes beside a plate of golden crisp {SP} cubes, close-up.",
  K + f"a hand patting {SP} cubes dry with a paper towel, a half-full basket of {AF} beside them.",
  K + f"a cut-open {SP} cube with dark burnt edges and a pale hard middle, beside tiny burnt slivers on a white plate, close-up.",
  K + f"{SP} cubes stuck to the perforated basket of the pull-out drawer of {AF}, a hand holding a spatula lifting one off.",
  K + f"a hand shaking the drawer of {AF} with pale {SP} cubes inside, the other hand holding a small round kitchen timer with a plain blank face.",
  K + f"a halved baked sweet potato with a firm, pale, undercooked center beside a fully soft baked {SP}, on a white plate.",
 ],
 9: [
  K + "a whole sweet potato in the middle of the marble counter with three small empty white plates arranged around it.",
  K + f"a white bowl of grains topped with golden crispy {SP} cubes and salad greens, a fork resting in it.",
  K + f"a white plate of golden {SP} fries with a small bowl of dipping sauce beside it.",
  K + f"a split baked {SP} on a white plate topped with black beans, melted cheese and a spoonful of yogurt.",
  K + f"a hand picking up a sweet potato from the marble counter, {AF} already waiting beside it.",
  K + f"two forks reaching for golden {SP} cubes on a shared white plate.",
 ],
 10: [
  K + "whole sweet potatoes in an open wooden crate on a shelf in a dark pantry cupboard.",
  K + "a hand lifting a whole sweet potato out of the vegetable drawer of an open refrigerator.",
  K + f"a hand pressing the lid closed on a clear glass airtight container of cooked {SP} cubes on a refrigerator shelf.",
  K + f"a hand tipping cooked {SP} cubes from a glass container into the basket of the open pull-out drawer of {AF}.",
  K + f"a hand placing a plate of {SP} cubes into an open microwave oven.",
 ],
}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "cook_sweet_potatoes.notes.json", "that turn crispy potatoes soggy", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
