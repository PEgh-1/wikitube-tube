#!/usr/bin/env python3
"""Plans de l'épisode « How to Boil Eggs Perfectly ». Annotations dans boil_eggs.notes.json."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-12-17-boil-eggs-easy-to-peel"
K = "In a light Scandinavian kitchen with a white induction cooktop set in an oak counter, sage-green cabinets and a window: "
TAIL = ("Photorealistic photograph for a practical home cooking how-to video, soft natural daylight. Adult hands, rolled-up sleeves of a mustard-yellow cotton shirt, "
        "only hands and forearms in the frame, no head, no face. 16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
HERO = (K + "a small white plate of halved boiled eggs, some with a bright jammy orange center and some with a fully set pale yellow yolk, a hand holding a smooth, cleanly peeled whole egg above the plate, "
        "a few pieces of brown shell on the oak counter, three-quarter view.")
YOUNEED = ("Flat lay photographed from directly above on a light oak surface, items neatly arranged with clear space between them: six brown eggs in an open plain unprinted grey cardboard carton, "
           "an empty medium stainless steel saucepan, a stainless steel slotted spoon, a small round kitchen timer with a plain blank face, and a glass bowl of water and ice cubes.")
MISTAKES = [
 K + "a hand dropping a brown egg from high above a medium stainless steel saucepan of boiling water, a cracked brown egg already in the pan with white strings of egg white leaking out, close-up.",
 K + "two halved boiled eggs side by side on a wooden board, one undercooked with a liquid yolk spilling out, the other with a dry, crumbly, chalky pale yolk, a hand hovering between them, a small round kitchen timer with a plain blank face lying unused in the background.",
 K + "hot boiled brown eggs left steaming on a plate on the oak counter with no ice anywhere, one egg cut in half in front showing a grey-green ring around a dry pale yolk, close-up.",
]
P = {
 1: [
  K + "a hand taking a plain unprinted grey cardboard carton of large brown eggs out of an open refrigerator.",
  K + "six cold brown eggs in an open plain unprinted grey cardboard carton on the oak counter, tiny condensation droplets on the shells, a hand resting beside the carton, close-up.",
  K + "a hand lifting one brown egg from a half-empty plain unprinted grey cardboard carton that has clearly been opened for a while, a second full closed carton pushed to the back of the counter.",
  "Macro close-up of fingers holding a badly peeled boiled egg, the white torn and pitted, small pieces of brown shell still stuck to it, shell fragments on a small plate below.",
  K + "a hand holding a brown egg up to the window light to inspect the shell, another brown egg with a visible hairline crack set aside on a small saucer.",
  K + "seen from above, six brown eggs sitting in a single layer with a little space between them in a dry, empty medium stainless steel saucepan on the oak counter, a hand placing the last egg.",
  K + "seen from above, a very small saucepan crammed with brown eggs stacked in two layers and touching each other in simmering water, one shell cracked.",
  K + "a hand tipping a scoop of ice cubes into a large glass bowl of cold water standing on the oak counter right next to the white induction cooktop.",
 ],
 2: [
  K + "a hand holding a medium stainless steel saucepan under a running kitchen tap, the pan half full of water and no eggs in it, brown eggs waiting in a plain unprinted grey cardboard carton on the counter.",
  K + "a hand placing a lid on a medium stainless steel saucepan of water on the white induction cooktop, a little steam escaping under the lid.",
  K + "a medium stainless steel saucepan of water at a full rolling boil on the cooktop, a hand holding the lid just lifted, a small round kitchen timer with a plain blank face on the counter beside it.",
  K + "brown eggs sitting in a medium stainless steel saucepan of still, cold water with no bubbles at all on the cooktop, a hand hovering uncertainly over a small round kitchen timer with a plain blank face.",
  "Macro close-up of fingers lifting a large piece of brown shell cleanly off a smooth, glossy boiled egg white, the white completely intact.",
  K + "a small bowl of salt and a plain glass bottle of clear vinegar with no label pushed aside on the oak counter, a hand raised flat in a stop gesture, a saucepan of boiling water behind.",
  K + "a hand pouring a small splash of clear vinegar from a plain glass bottle with no label into a medium stainless steel saucepan of boiling water, close-up.",
  K + "a hand holding a stainless steel slotted spoon with one brown egg on it just above a medium stainless steel saucepan of boiling water, the open carton of eggs beside the cooktop.",
 ],
 3: [
  K + "a fingertip touching the smooth blank touch control of the white induction cooktop, the water in the medium stainless steel saucepan calming from big bubbles to small gentle bubbles.",
  K + "seen from the side, a stainless steel slotted spoon lowering one brown egg deep under the water, almost touching the bottom of a medium stainless steel saucepan, steam rising, close-up.",
  K + "seen from above, a brown egg rolling gently off a tilted slotted spoon onto the bottom of the saucepan, next to two brown eggs already under the water.",
  K + "a hand holding a brown egg between two fingers high above a saucepan of hot water as if about to drop it, the other hand raised flat in a stop gesture.",
  K + "close-up of a cracked brown egg at the bottom of a saucepan of simmering water, white strings of cooked egg white leaking out of the crack and drifting in the water.",
  K + "close-up of a brown egg with a thin hairline crack and a small bulge of cooked white, simmering calmly among intact brown eggs, a slotted spoon resting on the rim of the saucepan.",
  K + "a hand quickly lowering the last brown egg with a slotted spoon into a saucepan where five brown eggs are already under the water, the empty grey cardboard carton beside the cooktop.",
  K + "a hand holding a slotted spoon by the very end of its long handle, the hand well above and to the side of the saucepan, steam rising from the water below without touching the hand.",
 ],
 4: [
  K + "a hand pressing the button on top of a small round kitchen timer with a plain blank face on the oak counter, a saucepan with brown eggs under the water on the cooktop behind.",
  K + "close-up of brown eggs resting under gently simmering water in a medium stainless steel saucepan, small steady bubbles rising around them.",
  K + "close-up of brown eggs bouncing and knocking together in a violent rolling boil with big bubbles, one shell visibly cracked.",
  K + "a boiled egg cut in half on a wooden board showing a set white and a bright jammy orange center, a knife lying beside it, close-up.",
  K + "a boiled egg cut in half on a wooden board showing a fully set, firm pale yellow yolk with no grey ring, a knife lying beside it, close-up.",
  K + "two brown eggs side by side on the oak counter, one clearly larger than the other, a hand picking up the larger egg.",
  K + "an uncovered medium stainless steel saucepan of gently simmering brown eggs on the cooktop, its lid resting on the oak counter beside it, three-quarter view.",
  K + "a hand holding a slotted spoon ready just above the saucepan of eggs, a small round kitchen timer with a plain blank face in the foreground, a glass bowl of ice water waiting beside the cooktop.",
 ],
 5: [
  K + "a slotted spoon lowering a hot, steaming brown egg into a large glass bowl of water and ice cubes right beside the cooktop, the saucepan behind, close-up.",
  K + "six brown eggs resting under the water among ice cubes in a large glass bowl on the oak counter, a small round kitchen timer with a plain blank face beside the bowl.",
  K + "a hand holding half of a boiled egg with a bright jammy orange center just above a glass bowl of ice water, close-up.",
  K + "hot boiled brown eggs left sitting in a drained, steaming saucepan on the oak counter, no ice and no bowl of water anywhere, steam still rising from the eggs.",
  "Macro close-up of a hard-boiled egg cut in half, a clear grey-green ring around a dry, pale, crumbly yolk.",
  K + "a hand calmly lifting half of a boiled egg with a thin grey-green ring around the yolk from a small plate, about to eat it, close-up.",
  K + "a hand lifting a cold, wet brown egg out of a glass bowl of ice water, water droplets falling, the shell intact, close-up.",
  K + "a hand adding a handful of fresh ice cubes to a glass bowl of brown eggs in water where the earlier ice has almost melted.",
 ],
 6: [
  K + "a hand tapping the wide end of a cooled brown boiled egg on the oak counter, small cracks appearing at that end, a glass bowl of ice water behind.",
  K + "a flat palm gently rolling a brown boiled egg back and forth on the oak counter, the shell covered in fine cracks, close-up.",
  "Macro close-up of a brown boiled egg held between fingertips, the whole shell covered in a fine web of small cracks.",
  K + "a thumb pressing too hard on a cracked brown boiled egg on the counter, the shell caved in and a clear dent in the white underneath, close-up.",
  "Macro close-up of fingers lifting a long strip of tiny brown shell fragments held together by a thin translucent membrane off a smooth boiled egg white.",
  K + "a hand setting several cooled, uncracked brown boiled eggs into a dry bowl to keep for later, one cracked egg left on the oak counter in front.",
  K + "two cracked brown boiled eggs on a small plate ready to peel, the rest of the eggs intact in a bowl behind them.",
  K + "a hand holding a brown boiled egg covered in fine cracks just above a glass bowl of water, the thumb resting on the wide end, ready to peel.",
 ],
 7: [
  K + "close-up of a thumb breaking into the shell at the wide, rounded end of a brown boiled egg covered in fine cracks.",
  "Macro close-up of the wide end of a boiled egg with the cap of brown shell lifted off, showing the small flat dimple in the white where the air pocket was.",
  "Macro close-up of a thumb and forefinger pinching a piece of brown shell together with the thin translucent membrane under it and lifting both away from the smooth egg white.",
  K + "fingers pulling a large piece of brown shell away in one piece from a smooth, glossy boiled egg white, close-up.",
  K + "fingers peeling a brown boiled egg under a thin stream of cold water from the kitchen tap over the sink, close-up.",
  "Macro close-up of water running under a lifted piece of brown shell and thin membrane on a boiled egg, the shell sliding off the wet, glossy white.",
  K + "hands gently patting a smooth, perfectly peeled white boiled egg dry on a folded plain kitchen towel on the oak counter.",
  K + "a knife cutting a peeled boiled egg in half on a wooden board, a bright jammy orange center showing, fingers sprinkling a pinch of salt over it.",
 ],
 8: [
  K + "two peeled boiled eggs on a small plate, one smooth and one torn and pitted, a hand picking up the torn one.",
  "Macro close-up of fingers peeling a boiled egg badly, chunks of white torn away and stuck to the pieces of brown shell.",
  K + "a hand taking a brown egg from an older, half-empty plain unprinted grey cardboard carton, a large glass bowl filled with lots of ice cubes and water beside it.",
  K + "a halved boiled egg on a wooden board with a very liquid yolk running out onto the board, a hand turning the dial of a small round kitchen timer with a plain blank face.",
  K + "a halved boiled egg with a grey-green ring around the yolk on a small plate, a hand dropping extra ice cubes into a glass bowl of ice water beside it.",
  K + "a boiled brown egg with a crack and a small bulge of cooked white on a small plate, half of it already peeled and looking perfectly good to eat, a hand holding the plate.",
 ],
 9: [
  K + "a hand turning the dial of a small round kitchen timer with a plain blank face, a row of four halved boiled eggs with different yolks softly blurred behind.",
  K + "a boiled egg cut in half on a wooden board, a set white and a soft dark orange center, a little yolk slowly running onto the board, close-up.",
  K + "a boiled egg cut in half on a wooden board, a glossy jammy orange yolk that holds its shape without running, close-up.",
  K + "a boiled egg cut in half on a wooden board, a golden yellow yolk that is just firm with a slightly darker creamy center, close-up.",
  K + "a boiled egg cut in half with a fully firm, pale yellow yolk on a wooden board, a small bowl of chopped egg salad and a fork beside it.",
  K + "a knife cutting open a single boiled egg on a wooden board to check the yolk, a small round kitchen timer with a plain blank face beside the board, the saucepan behind.",
 ],
 10: [
  K + "a hand lifting cooled brown boiled eggs out of a glass bowl of ice water onto a folded plain kitchen towel.",
  K + "a hand placing a bowl of unpeeled brown boiled eggs on a shelf inside an open refrigerator.",
  K + "close-up of unpeeled brown boiled eggs with intact shells in an open clear glass container on a refrigerator shelf, a hand touching one shell.",
  K + "a hand taking one unpeeled brown boiled egg from a clear glass container on a refrigerator shelf, fresh vegetables on the shelf behind.",
  K + "a hand pressing the lid closed on a clear glass container of peeled white boiled eggs on the oak counter.",
  K + "a soft-boiled egg in a plain white egg cup with the top removed, a runny orange center, a small spoon dipping in, strips of toast on the plate beside it.",
 ],
}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "boil_eggs.notes.json", "that ruin a simple boiled egg", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
