#!/usr/bin/env python3
"""Plans de l'épisode « Learn to Cook: 8 Kitchen Basics Every Beginner Should Know ». Annotations dans cook_basics.notes.json."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-12-02-learn-to-cook-basics"
K = "In a bright kitchen with a light stone countertop, white cabinets and a stainless steel gas cooktop: "
TAIL = ("Photorealistic photograph for a practical home cooking how-to video, soft natural daylight. Adult hands, rolled-up sleeves of a teal-green cotton shirt, "
        "only hands and forearms in the frame, no head, no face. 16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
HERO = (K + "a hand slicing a red bell pepper with a chef's knife on a wooden cutting board, small glass bowls of chopped vegetables lined up beside it, "
        "a skillet of golden browned mushrooms on the cooktop behind, three-quarter view.")
YOUNEED = ("Flat lay photographed from directly above on a light stone surface, items neatly arranged with clear space between them: a chef's knife, a wooden cutting board, "
           "a plain steel skillet, a small white bowl of salt next to a plain wooden pepper mill, and a small mechanical kitchen timer with a plain blank face. No packaging, no labels.")
MISTAKES = [
 K + "a hand hurriedly chopping half an onion on a cutting board while, right beside it on the lit gas cooktop, chopped onions are burning dark brown and smoking in a frying pan, whole unprepared vegetables scattered on the counter.",
 K + "a frying pan on a gas burner with a very high flame licking up its sides, blackened burnt garlic slices smoking in the pan, a hand reaching for the burner knob, close-up.",
 K + "a hand tipping a saucepan of tomato sauce straight onto a plate of pasta, a clean unused spoon lying untouched on the counter in the foreground, close-up.",
]
P = {
 1: [
  K + "an open cookbook lying on the counter seen at a low angle, its pages softly out of focus and unreadable, a finger following the page, the gas cooktop behind with all burners off and an empty pan on it.",
  K + "a neat row of small glass bowls on the counter, each holding one prepared ingredient: diced onion, sliced carrot, chopped garlic, green herbs, a hand setting the last bowl in line, seen from above.",
  K + "a hand sliding diced carrot from a wooden cutting board into a small glass bowl with the back of a chef's knife, more small bowls of chopped vegetables standing next to the gas cooktop, close-up.",
  K + "a hand placing a wooden spoon and a spatula beside a skillet and a saucepan set out ready on the unlit gas cooktop, close-up.",
  K + "a hand calmly tipping a small glass bowl of diced onion into a skillet on the lit gas cooktop, the other bowls of prepared ingredients waiting within reach, relaxed tidy scene.",
  K + "a finished plate of sautéed vegetables being set down on a tidy counter by one hand, empty small glass bowls stacked neatly beside the cooktop, warm calm mood.",
 ],
 2: [
  K + "a hand drawing the blade of a chef's knife along a honing steel held upright on a wooden cutting board, close-up on the bright sharp edge.",
  K + "hands lowering a wooden cutting board onto a folded damp grey cloth laid flat on the stone countertop, low side view, close-up.",
  K + "extreme close-up of a hand holding a chef's knife in a pinch grip: thumb and bent forefinger pinching the blade just in front of the handle, the other three fingers wrapped around the handle.",
  K + "close-up of a left hand in a claw shape holding half an onion on a cutting board, fingertips tucked back, the flat side of a chef's knife blade resting against the knuckles.",
  K + "a chef's knife gliding slowly through a zucchini on a wooden cutting board, even slices falling away, the guiding hand in a claw shape, relaxed grip, close-up.",
  K + "hands slowly slicing a peeled carrot into rounds with a chef's knife on a wooden cutting board, a whole potato waiting beside it, the guiding hand in a claw shape.",
  K + "a hand holding a clean spoon above a small simmering saucepan on the gas cooktop, a small white bowl of salt on the counter beside it, close-up.",
 ],
 3: [
  K + "fingers sprinkling a small pinch of salt over onions just starting to cook in a skillet on the gas cooktop, a small white bowl of salt beside it, close-up.",
  K + "a wooden spoon stirring lightly salted diced vegetables and pieces of chicken in a skillet at the start of cooking, a little steam rising, close-up.",
  K + "a hand lifting a clean metal spoon with a little sauce from a saucepan on the cooktop, two used spoons resting in a small dish on the counter, close-up.",
  K + "a spoonful of pale soup held above a pot, the other hand pinching salt from a small white bowl, ready to add it, close-up.",
  K + "a hand dropping a small knob of butter into a saucepan of red tomato sauce, a small dish of sugar with a teaspoon on the counter beside it, close-up.",
  K + "a hand squeezing half a lemon over a finished pot of stew on the cooktop, a small plain glass bottle of vinegar standing beside it, close-up.",
  K + "a hand holding a tasting spoon over a steaming pot, a row of clean spoons laid out on a folded cloth on the counter, close-up.",
  K + "fingers pinching coarse salt from a small white bowl held in the other hand, a skillet of vegetables on the cooktop behind, macro close-up.",
  K + "a plate of pale, plain boiled vegetables and plain chicken breast on the counter, a hand bringing a small white bowl of salt next to it, close-up.",
 ],
 4: [
  K + "a frying pan on a gas burner turned to its highest flame, the flames spreading wide under the pan, a hand on the burner knob, low close-up.",
  K + "an empty skillet warming over a medium, steady blue gas flame, a hand holding a plain glass bottle of cooking oil ready beside it but not pouring yet, low side view.",
  K + "a hand turning a gas burner knob down while pieces of chicken in the skillet are browning very dark at the edges and a little smoke rises, close-up.",
  K + "a hand turning a gas burner knob up under a skillet where pale pieces of chicken sit quietly with no steam and no browning, close-up.",
  K + "three different pans side by side on the counter, a thin steel skillet, a heavy black cast-iron pan and a dark nonstick pan, a hand resting on the handle of the cast-iron one.",
  K + "wet fingertips flicking a few drops of water into a hot empty steel skillet on the gas cooktop, the droplets sizzling and dancing on the surface, close-up.",
  K + "two halves of the same skillet seen from above: on one side golden-brown seared potato slices, on the other side blackened burnt ones, a spatula lifting a golden slice.",
  K + "macro close-up of a thin layer of oil shimmering with fine ripples in a hot skillet over a gas flame, no smoke, a hand holding a piece of chicken with tongs just above.",
  K + "a hand lifting a skillet with lightly smoking oil off the gas burner and holding it above the cooktop, the flame still visible underneath.",
  K + "a skillet completely packed with sliced mushrooms piled on top of each other on the gas cooktop, steam rising, a hand holding a wooden spoon above it.",
 ],
 5: [
  K + "a hand tipping a whole large bowl of sliced mushrooms at once into a skillet already full on the gas cooktop, thick steam rising and liquid pooling in the pan, close-up.",
  K + "close-up of a crowded skillet with grey, wet, limp sliced mushrooms and pale grey pieces of meat sitting in liquid, no browning at all.",
  K + "a wide skillet with a single layer of mushroom slices browning golden with clear space between each piece, a hand placing one more slice with tongs, seen from above.",
  K + "a hand sliding golden-brown mushrooms from a skillet onto a white plate next to the cooktop, a bowl of raw sliced mushrooms waiting for the second batch.",
  K + "macro close-up of deeply golden-brown seared mushrooms and a piece of meat with a dark crust in a skillet, a fork lifting one mushroom.",
  K + "hands in oven mitts holding a metal baking tray of roasted vegetable pieces spread out in a single layer with space between them, the open oven behind.",
  K + "a hand setting a wide skillet next to a small crowded frying pan on the gas cooktop, moving the pieces of chicken from the small pan into the wide one with tongs.",
 ],
 6: [
  K + "two hands covered in white soap lather being washed under running water at the kitchen sink, a raw chicken breast on a plate at the edge of the counter, close-up.",
  K + "two cutting boards set well apart on the counter: a plain red plastic board with a raw chicken breast, and a wooden board with salad leaves and tomatoes, a hand moving the wooden board further away.",
  K + "a hand placing a covered glass dish of salad into an open refrigerator, a lidded pot steaming on the lit gas cooktop in the background.",
  K + "a hand pushing a digital probe thermometer with a blank dark screen into the thickest part of a golden roasted chicken thigh in a roasting dish, close-up.",
  K + "hands pressing the lid onto a glass container of leftover cooked rice and vegetables, the open refrigerator behind, a small mechanical kitchen timer with a plain blank face on the counter.",
  K + "the inside of an open refrigerator: a covered tray of raw meat on the bottom shelf, containers of cooked food and salad on the upper shelves, a hand sliding the raw meat tray onto the bottom shelf.",
  K + "a roasted chicken resting on a wooden board on the counter, loosely covered with a sheet of foil, a hand laying a carving knife down beside it without cutting.",
 ],
 7: [
  K + "a hand taking a skillet with a seared steak off the gas burner and setting it aside on the counter, a small mechanical kitchen timer with a plain blank face beside it.",
  K + "a seared steak and a cooked chicken breast resting untouched on a wooden cutting board, a few juices on the board, a hand setting a small mechanical kitchen timer with a plain blank face next to them, close-up.",
  K + "a baking tray of roasted vegetables and a bubbling golden casserole dish cooling on a trivet on the counter, a hand in an oven mitt letting go of the dish.",
  K + "a hand lifting the lid slightly from a saucepan of fluffy cooked rice off the heat, a golden pasta bake resting in its dish beside it, a wisp of steam.",
  K + "one hand washing a skillet with a soapy sponge at the sink, plates with green salad and rice already served on the counter beside a resting steak on a board.",
  K + "a hand slicing a rested steak on a wooden board, the slices pink and juicy with almost no juice running onto the board, close-up.",
  K + "a hand lifting a sheet of foil off a golden roasted chicken resting on a wooden board, a small mechanical kitchen timer with a plain blank face beside it, serving plates ready.",
 ],
 8: [
  K + "a hand wiping the stone countertop with a folded cloth while a lidded pot simmers on the gas cooktop behind, the other hand putting a jar back on a shelf.",
  K + "a kitchen sink filled with hot soapy water and foam, hands washing a chef's knife and a cutting board with a sponge, steam rising.",
  K + "a hand sweeping carrot peels and onion skins with the back of a knife from a cutting board into a plain bowl standing on the counter, close-up.",
  K + "a clean, clear countertop and an empty shining sink, a hand setting a served plate of food on the counter, only a few clean dishes drying on a rack.",
  K + "a hand turning the handle of a saucepan inward over the gas cooktop, away from the edge of the counter, a flat metal pan lid lying within reach right next to the stove, close-up.",
  K + "a hand firmly placing a flat metal lid onto a frying pan on the cooktop, the kitchen tap in the background turned off and a glass of water pushed away, close-up.",
  K + "a tidy counter with a wooden cutting board, one last small glass bowl of chopped herbs still waiting next to a simmering pot, a hand picking up the bowl, plates set out ready.",
 ],
 9: [
  K + "a hand tasting from a wooden spoon held over a pot of stew on the cooktop, the other hand resting on the counter next to a lemon and a jug of water, calm scene.",
  K + "a hand adding extra chopped potatoes and carrots from a bowl into a pot of soup, a small jug of water and a cut lemon on the counter beside it, close-up.",
  K + "a spoon stirring a swirl of white cream into a red curry in a pan, a small dish of sugar with a teaspoon beside the cooktop, close-up.",
  K + "a hand carefully ladling stew from the top of a pot into a clean second saucepan, a wooden spoon lying unused on the counter, the bottom of the first pot left undisturbed.",
 ],
 10: [
  K + "hands patting a raw chicken breast dry with a white paper towel on a cutting board, dried sliced mushrooms on another paper towel beside it, a skillet heating behind.",
  K + "fingers pinching salt from a small open white bowl standing next to the cooktop and sprinkling it from above over a skillet of vegetables, close-up.",
  K + "a hand holding a small plain digital probe thermometer with a blank dark screen inserted into a cooked chicken breast on a cutting board, close-up.",
 ],
 11: [
  K + "a hand stirring soft scrambled eggs in a small skillet with a spatula, a tray of roasted vegetables and a small pot of tomato pasta sauce on the counter beside the cooktop.",
  K + "two plates of scrambled eggs side by side on the counter, one pale and soft, one slightly more golden, a hand holding a fork over the second plate.",
  K + "a kitchen shelf with a plain glass bottle of oil, a small bowl of salt, a plain wooden pepper mill, a head of garlic, two onions and two plain unlabelled silver cans, a hand placing an onion.",
  K + "a hand confidently tossing vegetables in a skillet over the gas flame, a closed cookbook pushed aside at the far end of the counter, relaxed scene.",
 ],
}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "cook_basics.notes.json", "that make cooking stressful", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
