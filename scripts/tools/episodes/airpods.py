#!/usr/bin/env python3
"""Plans de l'épisode « How to Clean Your AirPods ». Annotations dans airpods.notes.json.
Dans les prompts, jamais le nom de la marque : « plain white wireless earbuds with short stems … no logo »."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-12-03-clean-airpods-case-ear-tips"
D = "On a light wooden desk next to a bright window: "
E = "plain white wireless earbuds with short stems and their small white charging case, no logo"
B = "a plain white wireless earbud with a short stem, no logo"
C = "a small plain white earbud charging case with rounded corners, no logo"
TAIL = ("Photorealistic photograph for a practical how-to video, soft natural daylight. Adult hands, rolled-up sleeves of a lavender-purple cotton shirt, "
        "only hands and forearms in the frame, no head, no face. The earbuds and their case are plain glossy white with no logo and no marking. Any phone screen is switched off and plain black. "
        "16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
HERO = (D + E + ", spotless and gleaming, the case open with one earbud inside and the other held between two fingertips, a folded soft grey cloth and two cotton swabs beside them, three-quarter view.")
YOUNEED = ("Flat lay photographed from directly above on a light wood surface, items neatly arranged with clear space between them: a folded soft grey lint-free cloth, "
           "a few white cotton swabs, a new plain white toothbrush with soft bristles, a small plain glass of clear water, and a small plain white pack of wet wipes with no label. No packaging text, no labels.")
MISTAKES = [
 D + "macro close-up of a hand poking a metal sewing pin into the small dark speaker mesh of " + B + ", a wooden toothpick lying on the desk beside it.",
 D + "a hand spraying a plain white spray bottle directly at " + E + ", droplets covering the earbuds and a small puddle of liquid around them, close-up.",
 D + "a hand aiming a plain white aerosol can of compressed air with a thin red straw straight at the speaker mesh of " + B + " held in the other hand, a small plain handheld vacuum lying on the desk beside it, close-up.",
]
P = {
 1: [
  D + "a hand lifting " + B + " out of its open white charging case, the second earbud still in the case, a smartphone with a dark blank screen lying beside it, close-up.",
  D + "two plain white wireless earbuds lying side by side, the left one with a soft white silicone ear tip, the right one with a hard plastic end and no ear tip, a fingertip pointing at the silicone tip, macro close-up.",
  D + "two hands spreading a soft grey cloth flat on the clean empty desk under a small white desk lamp that is switched on, " + E + " waiting at the edge of the cloth.",
  "In a bright bathroom: two hands drying themselves with a plain white towel next to a wash basin, a plain bar of soap on the edge of the basin, close-up.",
  "At a kitchen sink with a stream of water running from the tap: a hand holding two plain white wireless earbuds with short stems, no logo, right under the running water, close-up.",
  D + "macro close-up of " + B + " held between two fingertips toward the window light, a thin hairline crack visible on its glossy white shell.",
 ],
 2: [
  D + "a hand wiping the white body of " + B + " with a soft dry grey lint-free cloth, the open charging case beside it, close-up.",
  D + "a hand pulling a single plain white wet wipe out of a small plain white pack with no label, a small glass of clear water and a folded grey cloth beside it, " + E + " lying on the cloth.",
  D + "fingers wiping the short stem of " + B + " with a corner of a grey cloth, macro close-up on the stem and the glossy shell.",
  D + "a fingertip wrapped in a grey cloth making a small gentle circle on the glossy white shell of " + B + ", very light touch, macro close-up.",
  D + "a plain white bottle of bleach, a plain brown bottle and a plain blue spray bottle of household cleaner, all without labels, pushed to the side of the desk by a hand, " + E + " in the foreground.",
  D + "two plain white wireless earbuds with short stems, no logo, lying on a dry grey cloth to air dry, two hands resting on the desk on either side without touching them.",
  D + "macro close-up of a corner of a grey cloth moving slowly and carefully around the small dark speaker opening and the tiny microphone hole of " + B + ".",
  D + "a hand holding up a light grey cloth with visible yellowish-brown dirty smudges on it, " + E + " clean and shiny on the desk behind.",
  D + "extreme macro close-up of the small round dark speaker mesh of " + B + " held between two fingertips, the mesh facing the camera and dotted with yellowish wax.",
 ],
 3: [
  D + "extreme macro close-up of the small dark speaker mesh of " + B + ", clogged with specks of yellow-brown earwax, a fingertip pointing at the mesh.",
  D + "a hand gently rubbing the tip of a clean dry white cotton swab on the speaker mesh of " + B + " held between two fingers of the other hand, macro close-up.",
  D + "a hand sweeping the soft bristles of a new plain white toothbrush lightly across the speaker mesh of " + B + ", macro close-up.",
  D + "a metal sewing pin and a wooden toothpick held between fingertips just above the speaker mesh of " + B + ", without touching it, the other hand open in a stop gesture, macro close-up.",
  D + "a plain white aerosol can of compressed air with a thin red straw and a plain spray bottle standing at the far side of the desk, a hand pushing them away, " + B + " held safely in the other hand in the foreground.",
  D + "a hand holding a cotton swab very lightly with just two fingertips against " + B + ", slow careful gesture, relaxed fingers, close-up.",
  D + "a small white desk lamp switched on and shining directly on " + B + " held between two fingertips, the speaker mesh clearly lit, close-up.",
  D + "a hand holding a cotton swab with a visibly dirty yellow-brown tip, the other hand picking up a clean white cotton swab from a small pile, close-up.",
 ],
 4: [
  D + "a hand rubbing a fresh white cotton swab on the wax-clogged speaker mesh of " + B + ", three used swabs with dirty tips lying on the grey cloth beside it, macro close-up.",
  D + "a hand holding " + B + " upside down so its speaker mesh faces straight down toward the desk, the other hand brushing the mesh from below with a cotton swab, tiny specks of wax falling onto the grey cloth, close-up.",
  D + "fingertips pressing a small ball of plain blue reusable sticky putty gently against the speaker mesh of " + B + ", macro close-up.",
  D + "a hand setting " + B + " down on the grey cloth, the other hand moving a small glass of water away to the far edge of the desk, close-up.",
  "On a light wooden desk next to a bright window: a hand placing one plain white wireless earbud with a short stem, no logo, next to a smartphone with a dark blank screen, a second identical earbud beside it, the open white charging case nearby, close-up.",
  D + "a neat row of five used cotton swabs with slightly dirty tips lying on the grey cloth, a hand adding one more to the row, " + B + " beside them.",
  D + "a hand stroking the speaker mesh of " + B + " with a cotton swab held loosely between thumb and forefinger, feather-light touch, macro close-up.",
  D + "two plain white wireless earbuds with short stems and soft white silicone ear tips, no logo, lying on the grey cloth, a fingertip touching one silicone ear tip, macro close-up.",
 ],
 5: [
  D + "fingers gently pulling a soft white silicone ear tip off the end of " + B + ", the tip half removed, macro close-up.",
  "At a bathroom wash basin with a gentle stream of clear water running from the tap: fingers rinsing two small white silicone ear tips under the water, no soap anywhere, a folded grey cloth on the edge of the basin, close-up.",
  D + "two small white silicone ear tips lying on a dry grey cloth, a hand dabbing one of them dry with a corner of the cloth, the earbuds without tips waiting beside them, macro close-up.",
  D + "fingers pressing a white silicone ear tip firmly back onto the end of " + B + ", macro close-up.",
  D + "macro close-up of two white silicone ear tips in an open palm, one clean and intact, the other yellowed with a small tear in its edge.",
  "Extreme close-up of a hand wiping the outer part of an ear with a clean folded white cloth, only the ear, a little hair and the hand in the frame, no face visible.",
 ],
 6: [
  D + "a hand wiping the outside of " + C + ", its lid open, with a dry grey cloth, close-up.",
  D + "a hand wiping the closed lid of " + C + " with a single plain white wet wipe, a small plain white pack of wipes with no label beside it, close-up.",
  D + "a dry white cotton swab cleaning inside one of the two earbud wells of an open plain white charging case with no logo, grey lint visible near the hinge, a soft white toothbrush lying beside it, macro close-up.",
  D + "macro close-up of the bottom of " + C + " showing its small charging port, a fingertip covering the port while the other hand holds a damp cloth well away from it.",
  D + "macro close-up of the charging port at the bottom of " + C + ", a metal sewing pin held near the port without entering it, the other hand open in a stop gesture.",
  D + C + " standing on a grey cloth with its lid wide open and empty, the two earbuds lying beside it, hands resting away from it, calm view.",
  D + "macro close-up of the metal hinge and the inside of the open lid of " + C + ", a soft toothbrush flicking a small tuft of grey fluff out of the hinge.",
  D + E + " laid out neatly on a dry grey cloth, the case open and empty, a hand placing a cotton swab down beside them, calm wide view.",
 ],
 7: [
  D + "a hand placing " + B + " into its open white charging case, a small green light glowing on the front of the case, the other earbud already inside, close-up.",
  D + "an open palm holding two plain white wireless earbuds with short stems, no logo, the other hand tapping a smartphone with a dark blank screen lying on the desk, close-up.",
  D + "a hand gently rubbing a dry cotton swab on the speaker mesh of " + B + " once more, the second earbud waiting on the grey cloth, macro close-up.",
  D + "a hand wiping " + B + " with a small grey cloth just above its open white charging case, the other earbud already stored inside, a plain rolled gym towel at the edge of the desk.",
  D + "a hand holding a pencil and circling a square on a plain blank grid wall calendar with no writing, " + E + " lying beside the calendar on the desk.",
  D + "a hand holding a smartphone with a dark blank screen in one hand and a closed plain white earbud charging case with no logo in the other, as if about to ask for help, close-up.",
  D + "a hand closing the lid of " + C + " with the clean earbuds inside, a folded grey cloth and a few cotton swabs neatly arranged beside it, calm relaxed view.",
 ],
 8: [
  D + "an open palm holding two plain white wireless earbuds with short stems, no logo, a fingertip of the other hand pointing at one of them, a smartphone with a dark blank screen on the desk beside, close-up.",
  D + "a hand holding a smartphone with a dark blank screen, the thumb sliding sideways across the middle of the screen, " + E + " on the desk behind, close-up seen from behind the hand.",
  D + "macro close-up of a dry white cotton swab wiping the small silver metal contact at the very bottom tip of the stem of " + B + ", the open charging case beside it.",
  D + "a hand holding the open white charging case with both earbuds inside right next to a smartphone with a dark blank screen held in the other hand, close-up.",
 ],
 9: [
  D + "a hand putting a used cotton swab down on the desk beside " + E + ", the other hand open, palm up, in a helpless gesture, close-up.",
  D + "a hand drying a wet plain white earbud charging case with no logo with a grey cloth, droplets of water on the desk around it, two wet white earbuds lying beside it, close-up.",
  D + "a hand lifting " + B + " out of its open charging case, no light glowing on the case, the other earbud left inside, a white charging cable plugged into the bottom of the case, close-up.",
  D + "macro close-up of the perfectly clean dark speaker mesh of " + B + " held between two fingertips, the other hand held flat and wavering beside it in a doubtful so-so gesture.",
  D + "a small screwdriver and a thin plastic pry tool lying on the desk next to a closed plain white earbud charging case with no logo, a hand raised flat above them in a stop gesture, close-up.",
 ],
 10: [
  D + E + ", clean and shiny, the case open with both earbuds inside, a neatly folded grey cloth beside it, a hand resting calmly on the desk, wide view.",
  D + "a hand wiping " + B + " with a dry grey cloth, a plain rolled gym towel and a plain water bottle with no label beside it, close-up.",
  "Close-up of a hand sliding a closed plain white earbud charging case with no logo into the open front pocket of a plain grey backpack, away from a pair of blue jeans lying beside it with grey lint spilling out of the turned-out pocket.",
  "Extreme close-up of a hand dabbing the outer part of an ear dry with a small plain white towel, only the ear, slightly damp hair and the hand in the frame, no face visible.",
  D + "fingertips holding a worn, yellowed silicone ear tip next to a fresh clean white silicone ear tip, " + E + " behind them, macro close-up.",
 ],
}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "airpods.notes.json", "that damage your earbuds", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
