#!/usr/bin/env python3
"""Plans de l'épisode « How to Clean a Cast Iron Skillet ». Annotations dans cast_iron.notes.json."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-11-03-clean-cast-iron-skillet"
K = "In a bright kitchen with a black gas range, a light oak wooden counter, a white subway-tile backsplash, a white ceramic sink and a window: "
TAIL = ("Photorealistic photograph for a practical home cooking how-to video, soft natural daylight. Adult hands, rolled-up sleeves of a rust orange cotton shirt, "
        "only hands and forearms in the frame, no head, no face. Plain objects with no brand and no label. 16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
PAN = "the black cast iron skillet"
A = "a black cast iron skillet"
HERO = (K + "a hand holding the handle of a clean, smoothly seasoned black cast iron skillet, its empty cooking surface catching the window light, "
        "a small white bowl of coarse salt and a folded plain white cloth towel beside it, three-quarter view.")
YOUNEED = ("Flat lay photographed from directly above on a light oak wooden surface, items neatly arranged with clear space between them: an empty black cast iron skillet, "
           "a small white bowl of coarse salt, a small clear glass bottle of golden cooking oil with no label, a folded plain white lint-free cotton towel, "
           "a roll of plain white paper towels, a stiff wooden dish brush next to a small plain plastic pan scraper, and a plain gray oven mitt.")
MISTAKES = [
 K + f"{A} left soaking under greyish water in the sink, orange rust spots on its rim and handle, a hand letting go of the handle, close-up.",
 K + f"in front of an open dishwasher with its lower rack pulled out, a hand placing {A} on the rack between plain white plates, close-up.",
 K + f"a hand putting {A} that is still wet, covered in clear water droplets, onto a shelf inside an open light wooden cupboard, close-up.",
]
P = {
 # ---------- 1. Rinse while warm ----------
 1: [
  f"{A} on the black gas range just after cooking, flame off, a few browned food bits inside, a light wisp of steam, a hand approaching the handle.",
  f"a hand slipping on a plain gray oven mitt and gripping the handle of {A} with browned food bits on the black gas range, close-up.",
  f"a hand in a plain gray oven mitt tilting {A} to pour a little leftover fat into a small white ceramic heatproof bowl on the counter, close-up.",
  f"{A} with a few browned bits resting on a switched-off burner, a small round kitchen timer with a plain blank face on the counter beside the range.",
  f"a hand holding a glass of cold water pulled back away from {A} that is very hot, a light haze of smoke above the pan on the range, the other hand raised flat in a stop gesture.",
  f"hot water running from the kitchen tap into {A} held by its handle over the sink, light steam rising, close-up.",
  f"a hand scrubbing loose food bits in {A} with a stiff wooden dish brush in the sink, close-up.",
  f"a hand squeezing one small drop of clear mild dish soap from a plain unlabeled bottle into {A} with warm water in the sink, a little light foam, close-up.",
  f"{A} held above a sink full of soapy water, a hand stopping it from going into the water, the other hand raised flat, close-up.",
  f"a hand setting a small white bowl of coarse salt on the counter next to the rinsed, still damp {A[2:]}.",
 ],
 # ---------- 2. Salt scrub ----------
 2: [
  f"macro close-up of a fingertip pointing at a stubborn browned patch stuck on the bottom of {A}, a small bowl of coarse salt beside the pan.",
  f"a hand shaking a generous handful of coarse salt into the damp inside of {A}, close-up.",
  f"a hand rubbing coarse salt in small circles inside {A} with a folded plain white cloth, the other hand holding the handle, a wooden dish brush beside the pan, seen from above.",
  f"macro close-up of coarse salt grains being rubbed over a browned bit on the smooth black surface of {A}.",
  f"a gray steel wool pad lying on the counter beside {A}, a hand pushing the steel wool away from the pan, close-up.",
  f"close-up from above of {A} filled with coarse salt that has turned brown and dirty.",
  f"a hand tilting {A} to tip the brown dirty salt into a kitchen trash bin, close-up.",
  f"hot water from the tap rinsing {A} in the sink, the last salt grains washing away, close-up.",
  f"a fingertip gliding across the clean, smooth black inside of {A} with no food left on it, close-up.",
 ],
 # ---------- 3. Simmer off ----------
 3: [
  f"a wooden spatula pushing against a burnt crust of food stuck firmly in {A} on the counter, close-up.",
  f"a hand pouring a shallow layer of water from a plain clear glass jug into {A} with a burnt crust, the water only about a finger joint deep.",
  f"{A} holding a shallow layer of water on the black gas range over a medium blue flame, a hand on the burner knob.",
  f"close-up of a shallow layer of water gently simmering with small bubbles in {A}, light steam.",
  f"macro close-up of the burnt brown layer softening and lifting at its edges under gently simmering water in {A}.",
  f"a flat wooden spatula pushing the loosened burnt bits off the bottom of {A} in shallow water, close-up.",
  f"a hand turning off the knob of the black gas range, {A} with cloudy water on the burner, no flame.",
  f"a hand in a plain gray oven mitt carefully tilting {A} to pour the cloudy water into the sink, close-up.",
  f"{A} left with stagnant water and small orange rust spots appearing at the waterline, a fingertip pointing at the rust, close-up.",
  f"a hand setting the emptied, still wet {A[2:]} down on the counter next to a folded plain white cotton towel.",
 ],
 # ---------- 4. Dry ----------
 4: [
  f"two hands drying the inside and rim of {A} with a folded plain white lint-free cotton towel, close-up.",
  f"macro close-up of a faint damp film and tiny droplets left on the black surface of {A} after towelling.",
  f"a hand setting {A} on a burner of the black gas range and turning the knob to a small blue flame.",
  f"{A} warming over a low blue flame on the black gas range, thin wisps of vapor rising from the last damp spots.",
  f"close-up of the inside of {A} on the range, half of it still glossy wet and half already dry and matte.",
  f"an empty dry {A[2:]} on a lit burner, a hand in a plain gray oven mitt reaching to the burner knob, the other hand holding nothing, standing watch.",
  f"a wet {A[2:]} standing on a metal dish drying rack beside the sink, a hand lifting it off the rack by the handle.",
  f"macro close-up of orange rust spots and water droplets on the black surface of {A}.",
 ],
 # ---------- 5. Thin coat of oil ----------
 5: [
  f"a hand pouring a little golden oil from a half-filled small metal measuring spoon into the warm dry {A[2:]} on the range, flame off.",
  f"a hand holding a small clear glass bottle of pale golden vegetable oil with no label beside {A}, close-up.",
  f"a hand spreading oil over the inside of {A} with a folded white paper towel, seen from above.",
  f"a hand rubbing oil with a paper towel up the side, around the rim and onto the handle of {A}, close-up.",
  f"a hand tearing a fresh, clean, white paper towel from a plain roll beside {A}, the used oily paper towel lying on the counter.",
  f"a hand wiping the inside of {A} firmly with a clean dry white paper towel, as if removing all the oil, close-up.",
  f"macro close-up of the inside of {A} looking satin and even, not wet, with only a soft sheen.",
  f"a fingertip lightly touching the satin black surface of {A}, the faintest sheen catching the window light, macro close-up.",
  f"close-up of {A} with a thick shiny sticky layer of oil pooled and smeared inside, a fingertip lifting from the tacky surface.",
  f"a hand with a white paper towel wiping away oily streaks and a small pool of oil inside {A}, close-up.",
  f"a hand lifting the lightly oiled {A[2:]} by its handle toward a burner of the black gas range.",
 ],
 # ---------- 6. Heat ----------
 6: [
  f"a hand placing the lightly oiled {A[2:]} on a burner over a medium blue flame on the black gas range.",
  f"a hand switching on a plain stainless steel range hood above the gas range where {A} is heating, the window open nearby.",
  f"a view from above of {A} heating on a medium flame, the cook's hand resting on the counter nearby, close-up of the dry satin surface.",
  f"one faint thin wisp of smoke rising from {A} on a lit burner, backlit by the window light, close-up.",
  f"macro close-up of the thin oil film darkening on the surface of {A}, a light haze of smoke just above it.",
  f"{A} on the lit burner with a faint smoke, a small round kitchen timer with a plain blank face on the counter beside the range.",
  f"a hand turning the knob of the black gas range to off, the flame under {A} gone out.",
  f"a hand turning off the flame under {A} that gives off too much gray smoke, a metal pan lid ready nearby on the counter, the cook's hand staying close.",
  f"{A} left cooling on the switched-off burner, faint last wisp fading, the kitchen quiet, three-quarter view.",
  f"a hand raised flat in a warning gesture in front of the handle of {A} resting on the switched-off burner, a faint shimmer of heat above the pan.",
  f"close-up of the inside of {A} with a deep, even, glassy black finish reflecting the window light.",
 ],
 # ---------- 7. Store ----------
 7: [
  f"a hand lifting the clean, dry, cool {A[2:]} off the range by its handle.",
  f"a hand placing {A} on a dry shelf inside an open light wooden cupboard, a sturdy metal hook on the wall beside it.",
  f"a hand slipping a plain white paper towel inside {A} on a dry wooden shelf, close-up.",
  f"two black cast iron skillets stacked on a wooden shelf with a white paper towel between them, a hand adjusting the towel.",
  f"a hand placing a plain lid ajar on {A} with a folded white towel holding the lid open, close-up.",
  f"{A} tightly closed with a lid, droplets of condensation and a little orange rust on the rim as a hand lifts the lid, close-up.",
  f"an open cupboard under the sink showing the drain pipes, a hand holding {A} away from it, the other hand raised flat.",
  f"a hand taking the clean, dry, glossy black cast iron skillet off the shelf toward the gas range, vegetables ready on a cutting board.",
 ],
 # ---------- 8. Bonus : rouille ----------
 8: [
  f"a rusty black cast iron skillet with patches of orange rust on the counter, a hand picking it up.",
  f"a hand scrubbing orange rust spots off {A} with a gray steel wool pad, bare dull gray metal showing through, close-up.",
  f"a gray steel wool pad held in a hand above a half-scrubbed rusty black cast iron skillet, close-up.",
  f"a hand washing {A} with a sponge, warm water from the tap and a little mild soap foam in the sink.",
  f"{A} drying over a low blue flame on the black gas range, a few last wisps of vapor.",
  f"a hand holding the handle of the dry, bare-looking {A[2:]} in front of an open oven.",
  f"a black cast iron skillet with a clear long crack running across its bottom and deep pits, a fingertip pointing at the crack, close-up.",
 ],
 # ---------- 9. Bonus : culottage au four ----------
 9: [
  f"a hand carrying {A} toward an open oven, a small bottle of golden oil with no label on the counter.",
  f"a hand turning a plain unmarked oven temperature knob, the oven door closed, a black cast iron skillet waiting on the counter.",
  f"a hand rubbing a very thin layer of oil with a paper towel all over the outside and bottom of the dry upturned {A[2:]}.",
  f"a hand wiping the excess oil off {A} with a clean dry white paper towel, close-up.",
  f"a hand in a plain gray oven mitt placing {A} upside down on the middle rack of an open oven.",
  f"inside an open oven, a sheet of aluminum foil on the lower rack beneath a black cast iron skillet sitting upside down on the middle rack.",
  f"a closed oven with a glass door, a black cast iron skillet visible upside down inside, a small round kitchen timer with a plain blank face on the counter.",
  f"a hand turning the oven knob off, a black cast iron skillet upside down behind the closed glass door of the dark oven.",
 ],
 # ---------- 10. Bonus : dépannage ----------
 10: [
  f"three black cast iron skillets side by side on the counter, one glossy sticky, one with flakes and one clean, a hand pointing.",
  f"a fingertip touching a shiny, tacky patch of old oil inside {A}, close-up.",
  f"a hand in a plain gray oven mitt sliding {A} upside down into a hot oven.",
  f"a hand scrubbing the gummy inside of {A} with a stiff wooden dish brush and coarse salt.",
  f"macro close-up of small black flakes lying on the surface of {A}, a fingertip picking one up.",
  f"a hand spreading a thin film of oil with a paper towel inside the freshly rinsed and dried {A[2:]}.",
  f"a hand pouring a little golden oil into {A} heating on a low blue flame before food goes in.",
 ],
 # ---------- 11. Bonus : habitudes ----------
 11: [
  f"{A} on the black gas range, a plate of raw chopped vegetables ready beside it, a hand reaching for the burner knob.",
  f"a hand holding a flat palm well above the empty {A[2:]} warming over a medium flame, feeling the heat.",
  f"a pat of butter melting and foaming gently in {A}, a hand holding a wooden spatula.",
  f"a hand lifting a well browned piece of chicken with a metal spatula, releasing cleanly from {A}.",
  f"red tomato sauce bubbling in {A} with a newish, patchy gray-black surface, a hand stirring with a wooden spoon.",
  f"sliced potatoes and onions sizzling in a glossy, well seasoned black cast iron skillet, a hand holding the handle with a plain gray oven mitt.",
 ],
}
P = {i: [K + p for p in lst] for i, lst in P.items()}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "cast_iron.notes.json", "that ruin a good skillet", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
