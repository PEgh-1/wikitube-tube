#!/usr/bin/env python3
"""Plans de l'épisode « How to Clean a Monitor Screen ». Annotations dans clean_monitor.notes.json."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-12-24-clean-monitor-screen"
K = "In a bright home office with a white desk, a pale wall, a small green plant and a window on the left: "
TAIL = ("Photorealistic photograph for a practical home how-to video, soft natural daylight. Adult hands, rolled-up sleeves of a sage green cotton shirt, "
        "only hands and forearms in the frame, no head, no face, no reflection of a person in the screen. The computer monitor is plain black with thin bezels, no brand and no logo, "
        "and its screen is always switched off and plain black with nothing displayed, unless a plain solid color with no text is described. Plain objects with no brand and no label. "
        "16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
M = "a black desktop computer monitor on its stand, its screen switched off and plain black"
MON = "the black desktop computer monitor, its screen switched off and plain black"
DRY = "a light grey microfiber cloth"
DAMP = "a blue microfiber cloth"
BOWL = "a small white ceramic bowl of clear water"
HERO = (K + f"{M}, perfectly clean with no dust and no streaks, a hand resting a folded light grey microfiber cloth on the desk beside it, "
        "a plain keyboard pushed to the side, three-quarter view.")
YOUNEED = ("Flat lay photographed from directly above on a white desk surface, items neatly arranged with clear space between them: "
           "a folded light grey microfiber cloth, a folded blue microfiber cloth, a small plain clear bottle of water with no label, a small empty white ceramic bowl, "
           "a soft dry dusting brush with pale bristles and a plain wooden handle, and a thin plain white instruction booklet with a completely blank cover.")
MISTAKES = [
 K + f"a hand spraying a plain unlabeled spray bottle directly at the black screen of {M}, a mist of droplets on the screen and several drops running down toward the bottom frame, close-up on the hand and the screen.",
 K + f"a hand rubbing the black screen of {M} with a crumpled white paper towel, a plain unlabeled spray bottle of blue window cleaner standing on the desk beside it, close-up.",
 K + f"a hand pressing a cloth hard with stiff fingertips against one spot on the black screen of {M}, the knuckles tense, a faint pale ripple around the fingertips on the screen, close-up.",
]
P = {
 # ---------- 1. Turn it off and unplug it ----------
 1: [
  f"a fingertip pressing the small power button under the bottom edge of {M}, close-up.",
  f"a hand pulling a black power plug out of a white wall outlet near the floor, the cable leading up toward the white desk where {M} stands, close-up.",
  f"{M} with its black power cord lying unplugged and coiled on the white desk beside it, a hand resting on the desk, three-quarter view.",
  f"the back of a hand held lightly close to the black screen of {M} to feel its warmth, without touching it, close-up.",
  f"{M} seen from the front, the plain black screen filling most of the frame, a hand resting on the desk in front of it.",
  f"close-up at a low angle of the black screen of {M}, a thin layer of grey dust and several greasy fingerprints clearly visible in the side light from the window.",
  f"two hands sliding a plain keyboard and a plain mouse away to the side of the white desk in front of {M}.",
  f"one hand holding the side of the black frame of {M} to steady it, fingers on the frame only, not touching the screen, close-up.",
  f"a hand picking up a folded light grey microfiber cloth from the white desk in front of {M}.",
 ],
 # ---------- 2. Choose a clean microfiber cloth ----------
 2: [
  f"a hand holding up a soft light grey microfiber cloth, a pair of plain glasses lying on the white desk beside it, {M} in the background, close-up.",
  f"two hands spreading {DRY} flat on the white desk to inspect it, the cloth spotless and dry, close-up from above.",
  f"two hands shaking out {DRY} in the daylight from the window, the cloth hanging open, {M} in the soft background.",
  f"macro close-up of a single small dark grain of grit caught in the fibers of {DRY}, a fingertip pointing at it.",
  f"two hands folding {DRY} into a neat flat square pad on the white desk, close-up.",
  f"a hand turning over a folded light grey microfiber pad to show a clean fresh side, close-up, {M} in the background.",
  f"a hand pushing a roll of plain white paper towels and a plain box of tissues away to the far edge of the white desk, {M} beside them.",
  f"macro close-up of the rough, coarse fibers of a torn white paper towel, with small bits of white lint coming off it onto a black surface.",
  f"an old folded white cotton T-shirt and a checked kitchen dish towel lying on the white desk, a hand pushing them aside, {M} in the background.",
 ],
 # ---------- 3. Dust the screen with the dry cloth ----------
 3: [
  f"a hand bringing a dry folded light grey microfiber pad toward the dusty black screen of {M}, {BOWL} set far away at the other end of the desk.",
  f"a hand laying a folded light grey microfiber pad flat against the top left corner of the black screen of {M}, close-up.",
  f"a hand wiping the black screen of {M} with a folded light grey microfiber pad in one long straight horizontal line, a clean dust-free band left behind it on the dusty screen.",
  f"a hand wiping a lower band of the black screen of {M} with a folded light grey microfiber pad, the upper half of the screen already clean and the lower half still dusty.",
  f"close-up of relaxed fingers resting very lightly on a folded light grey microfiber pad gliding over the black screen of {M}, an obviously gentle touch.",
  f"a fingertip pressing hard on the black screen of {M}, a pale ripple mark spreading on the screen around the fingertip, the other hand raised flat in a stop gesture, close-up.",
  f"a hand turning over a folded light grey microfiber pad, one side visibly covered in grey dust and the other side clean, in front of {M}, close-up.",
  f"a hand using the folded edge of {DRY} to reach the bottom corner of the black screen of {M}, where the screen meets the frame, macro close-up.",
  f"{M} with a clean, dust-free black screen, a hand setting a folded light grey microfiber pad down on the white desk beside it.",
  f"macro close-up of two greasy fingerprints still visible on the otherwise clean black screen of {M}, a fingertip pointing at them without touching.",
 ],
 # ---------- 4. Dampen the cloth, never the screen ----------
 4: [
  f"a hand holding a folded blue microfiber cloth next to a small plain clear bottle of water with no label on the white desk, {M} in the background.",
  f"a hand pouring clear water from a small plain clear bottle with no label into a small white ceramic bowl on the white desk, close-up.",
  f"a hand holding a plain unlabeled spray bottle pointed at the black screen of {M}, the other hand raised flat in a stop gesture between the bottle and the screen, close-up.",
  f"macro close-up of a single drop of water running down the black screen of {M} and reaching the gap of the bottom frame.",
  f"a hand holding {DAMP} over {BOWL} at the far end of the white desk, {M} well away at the other end of the desk.",
  f"a hand dipping one corner of {DAMP} into {BOWL} on the white desk, close-up.",
  f"a fist squeezing the wet corner of {DAMP} hard over {BOWL}, a few drops falling into the bowl, close-up.",
  f"a fingertip touching the slightly darker, barely damp corner of {DAMP} held in the other hand, no drops, close-up.",
  f"a hand pinching the corner of {DAMP}, one single drop of water hanging from it over {BOWL}, macro close-up.",
 ],
 # ---------- 5. Wipe smudges with light strokes ----------
 5: [
  f"a hand wiping the black screen of {M} with the corner of {DAMP} in a straight horizontal line, a faint damp trace behind it, close-up.",
  f"a hand wiping the black screen of {M} with {DAMP}, working downward from the top, the upper part of the screen faintly damp in overlapping bands.",
  f"close-up of relaxed fingers guiding {DAMP} very lightly over the black screen of {M}, an obviously gentle touch.",
  f"macro close-up of one stubborn greasy fingerprint on the black screen of {M}, a hand holding {DAMP} just beside it, not rubbing.",
  f"a hand passing the damp corner of {DAMP} gently over one fingerprint on the black screen of {M}, the fingerprint half gone, close-up.",
  f"a fingernail about to scratch at a small mark on the black screen of {M}, the other hand raised flat in a stop gesture, macro close-up.",
  f"a hand wiping carefully with {DAMP} along the edge of the black screen of {M}, just beside the thin black frame, macro close-up.",
  f"a hand dipping the corner of {DAMP} into {BOWL} again at the far end of the white desk, {M} well away in the background.",
  f"a hand setting {DAMP} down on the white desk and picking up a folded light grey microfiber cloth, the black screen of {M} faintly damp.",
 ],
 # ---------- 6. Dry it and check for streaks ----------
 6: [
  f"a hand turning a folded light grey microfiber pad to a clean side in front of the faintly damp black screen of {M}, close-up.",
  f"a hand drying the black screen of {M} with a folded light grey microfiber pad in one long straight horizontal line, close-up.",
  f"macro close-up of a folded light grey microfiber pad lifting a faint film of moisture off the black screen of {M}, a dry clear band behind the cloth.",
  f"a low side view along the surface of the black screen of {M}, looking toward the bright window, a hand resting on the top of the frame.",
  f"a side view at a sharp angle of the black screen of {M}, a few faint streaks catching the light from the window, a fingertip pointing at them.",
  f"a hand going over one small area of the black screen of {M} with the corner of {DAMP}, a folded light grey microfiber cloth ready in the other hand, close-up.",
  f"{M} standing clean and untouched on the white desk, a small round kitchen timer with a plain blank face beside it, hands resting on the desk away from the monitor.",
  f"a hand holding a black power plug in the air, not yet plugged into the white wall outlet beside it, the white desk with {M} in the background.",
 ],
 # ---------- 7. Clean the frame, stand and vents ----------
 7: [
  f"a view from behind of {M}, showing the dusty black back panel, the stand and the top edge of the frame, a fingertip leaving a clean trail in the dust on the stand.",
  f"a hand wiping the thin black frame and the stand of {M} with {DAMP}, close-up.",
  f"macro close-up of the small buttons and the cable ports on the underside and back of a black desktop computer monitor, a hand holding {DAMP} well away from them.",
  f"a hand dusting the ventilation slots on the black back panel of a desktop computer monitor with a soft dry dusting brush with pale bristles, close-up.",
  f"macro close-up of a soft dry dusting brush sweeping grey dust away from the ventilation slots on the back of a black desktop computer monitor, small dust particles in the air.",
  f"macro close-up of the ventilation slots on the back of a black desktop computer monitor, a hand holding a cotton swab back away from the slots, the other hand raised flat in a stop gesture.",
  f"a hand sliding a folded light grey microfiber cloth along a loose black power cable lying unplugged on the white desk behind {M}, close-up.",
  f"a hand pushing a black power plug into a white wall outlet near the floor, the white desk with {M} above, close-up.",
  "a black desktop computer monitor on its stand, switched on and showing one plain solid soft blue color across the whole screen with no text and no icons, perfectly clean and streak-free, a hand resting on the white desk in front of it.",
 ],
 # ---------- 8. Bonus : taches tenaces ----------
 8: [
  f"macro close-up of a dried greasy splash mark on the black screen of {M}, a fingertip pointing at it without touching.",
  f"two hands opening a thin plain white instruction booklet with blank pages on the white desk in front of {M}, close-up.",
  f"a fingertip resting on a page of an open plain white instruction booklet whose pages show only blurred grey lines, {M} in the soft background, close-up.",
  f"a plain unlabeled bottle of clear liquid and a plain white sealed wipe sachet with no label on the white desk, an open plain white instruction booklet between them and {M}, a hand hovering undecided above them.",
  f"a hand opening the lid of a plain silver laptop with a black screen on the white desk beside {M}, the back of the monitor turned slightly toward the camera.",
  f"a hand holding {DAMP} next to a small plain clear bottle of water with no label on the white desk in front of {M}, calm and tidy.",
  f"a plain unlabeled spray bottle of blue window cleaner and a green abrasive scouring pad on the white desk, a hand pushing them firmly away from {M}.",
  f"a hand spraying a light mist from a plain unlabeled spray bottle onto a folded blue microfiber cloth held low over the white desk, far away from {M} in the background.",
 ],
 # ---------- 9. Bonus : traces qui restent ----------
 9: [
  f"a side view at a sharp angle of the black screen of {M} with several long streaks catching the window light, a hand holding a microfiber cloth beside it.",
  f"macro close-up of a dirty light grey microfiber cloth with dark greasy patches, held open in two hands.",
  f"a hand taking a fresh clean folded light grey microfiber cloth from a small neat stack on the white desk, the dirty cloth set aside, {M} in the background.",
  f"macro close-up of wet trails and small beads of water left on the black screen of {M} behind a soaked blue microfiber cloth.",
  f"a fist squeezing {DAMP} hard over {BOWL}, several drops falling, close-up.",
  f"macro close-up of a few pale chalky dried water spots on the black screen of {M}, a plain glass of tap water on the white desk beside it.",
  f"macro close-up at an angle of a dull, slightly lighter worn patch in the surface of the black screen of {M}, a fingertip pointing at it without touching.",
  f"a hand lifting a folded light grey microfiber cloth away from the black screen of {M} and setting it down on the white desk.",
 ],
 # ---------- 10. Bonus : liquide dans le cadre ----------
 10: [
  f"macro close-up of drops of water sitting along the bottom frame of {M} and seeping into the gap, a fingertip held back above the power button without pressing it.",
  f"{M} with its black power cord lying unplugged on the white desk beside it, a hand moving the plug farther away.",
  f"a hand gently blotting the bottom frame of {M} with a folded dry light grey microfiber cloth, close-up.",
  f"a hand holding a plain white hair dryer pointed toward {M}, the other hand raised flat in a stop gesture in front of it, close-up.",
  f"a hand holding a plain smartphone with a black screen next to an open plain white instruction booklet on the white desk, {M} unplugged in the background.",
  f"a hand holding a plain smartphone with a black screen close to the desk, the other hand resting on the frame of {M}, a plain notepad with blank pages and a pen beside it.",
  "a black desktop computer monitor on its stand, switched on and showing one plain solid pale grey color with no text and no icons, with one dark irregular patch and one thin vertical dark line on the picture, a fingertip pointing at the patch.",
 ],
 # ---------- 11. Bonus : habitudes ----------
 11: [
  f"{M}, perfectly clean, on a tidy white desk with a plain keyboard and a small green plant, a hand resting on the desk.",
  f"a hand pointing an index finger toward the black screen of {M}, the fingertip stopping clearly a short distance in front of the screen without touching it, side view close-up.",
  f"a hand lightly dusting the black screen of {M} with a folded dry light grey microfiber cloth, a faint film of dust on the part not yet wiped.",
  f"a folded blue microfiber cloth resting beside {BOWL} on the white desk, a hand picking it up, one small fingerprint visible on the black screen of {M} behind.",
  "at a white bathroom sink, two hands washing a light grey microfiber cloth in a little soapy water, a plain unlabeled bottle of fabric softener pushed away to the back of the counter, close-up.",
  "a light grey microfiber cloth and a blue microfiber cloth hanging to dry on a small white drying rack near a window, a hand placing a third folded cloth into a clean white drawer.",
  f"a hand moving a plain white mug of coffee and a small plate with a sandwich away from {M} to the far side of the white desk.",
  f"a neatly folded light grey microfiber cloth lying within reach on the white desk right beside the stand of {M}, a hand reaching for it.",
 ],
}
OTHER = {(11, 5), (11, 6)}  # salle de bain : pas le décor du bureau en préfixe
P = {i: [(p if (i, j) in OTHER else K + p) for j, p in enumerate(lst, 1)] for i, lst in P.items()}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "clean_monitor.notes.json", "that damage a monitor screen", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
