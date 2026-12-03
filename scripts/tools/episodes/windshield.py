#!/usr/bin/env python3
"""Plans de l'épisode « How to Clean Inside Your Windshield ». Annotations dans windshield.notes.json.
Chiffon bleu = essuyage (sec puis à peine humide) ; chiffon jaune = lustrage à sec."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-11-26-clean-inside-windshield"
C = ("Inside the cabin of an ordinary unbranded car parked in the shade of trees, seen from the front seats looking toward the windshield, "
     "plain grey dashboard, steering wheel on the left with a blank hub and no logo, all screens off and dark: ")
SUN = C.replace("parked in the shade of trees", "parked in harsh direct midday sun")
X = "Fully outdoors, standing beside an ordinary unbranded grey car parked in the shade of trees, no badge and no license plate visible, seen from outside the car: "
TAIL = ("Photorealistic photograph for a practical car-care how-to video, natural daylight. Adult hands, rolled-up sleeves of a burgundy-red cotton shirt, "
        "only hands and forearms in the frame, no head, no face. Generic unbranded car with no badge and no emblem, plain unlabelled bottles. 16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
HERO = (C + "a perfectly clear, streak-free windshield with a sunny tree-lined street sharply visible through it, a hand holding a folded yellow microfiber cloth resting on top of the dashboard, three-quarter view from the passenger side.")
YOUNEED = ("Flat lay photographed from directly above on a plain light grey surface, items neatly arranged with clear space between them: one folded blue microfiber cloth and one folded yellow microfiber cloth, "
           "a plain clear spray bottle of pale blue glass cleaner with no label, a plain clear bottle of water with no label, a small folded white towel, "
           "and a long-handled windshield cleaning wand with a triangular microfiber head next to a plain yellow sponge. No packaging, no labels.")
MISTAKES = [
 C + "a hand spraying glass cleaner from a plain spray bottle directly onto the inside of the windshield, the liquid running down the glass in long drips onto the grey dashboard, close-up.",
 C + "a hand wiping the inside of the windshield with a crumpled white paper towel, white lint specks and greasy smears left on the glass, a dirty grey rag lying on the dashboard, close-up.",
 SUN + "a hand wiping the inside of the hot windshield with a cloth in blinding direct sunlight, the glass covered with dried streaks and smears, hard shadows on the dashboard, close-up.",
]
P = {
 1: [
  C + "a hand pulling a plain metal key out of the ignition beside the steering wheel, the shadow of trees lying over the hood visible through the windshield, close-up.",
  C + "the back of a hand resting flat against the inside of the windshield glass to feel its temperature, shady trees outside, close-up.",
  C + "hands spreading a small plain white towel along the top of the dashboard at the base of the windshield, the front door standing wide open at the side.",
  C + "a hand unclipping a plain black phone holder from the dashboard, a small plain black dashcam already lying on the passenger seat, the black camera and sensor housing behind the rear-view mirror at the top of the windshield left untouched.",
  C + "the prepared cabin: the white towel on the dashboard, two folded microfiber cloths and a plain spray bottle on the passenger seat, a hand picking up the blue cloth, wide view.",
 ],
 2: [
  C + "a hand wiping the inside of the dusty, hazy windshield with a dry folded blue microfiber cloth, no bottle anywhere in view, close-up.",
  C + "macro close-up of a folded blue microfiber cloth lifting a line of grey dust and fine grit off the inside of the windshield, a cleaner stripe of glass behind it.",
  C + "a hand wiping the inside of the windshield in one downward stroke from the top, the other hand folding the blue cloth over to a fresh side, the used side grey with dust.",
  C + "a hand pushing a folded dry blue microfiber cloth into the lower corner of the windshield where the glass meets the dashboard, close-up.",
  C + "a hand holding up a blue microfiber cloth showing a grey greasy smear on it, the hazy windshield behind, close-up.",
  C + "a hand wiping the very top edge of the windshield just under the roof lining with a dry cloth, a thick line of dust along the edge, seen from below.",
  C + "a fingertip pointing at the deep lower corner of the windshield far behind the dashboard, a long-handled windshield cleaning wand lying ready on the passenger seat.",
 ],
 3: [
  C + "an arm stretched over the dashboard, fingertips with a cloth barely reaching the lower corner where the glass meets the dashboard, close-up of the tight gap.",
  C + "seen from the passenger seat, an arm reaching across to wipe the driver's side of the windshield above the steering wheel with a blue cloth.",
  C + "a hand holding a long-handled windshield wand whose triangular head is covered by a microfiber cloth, the head pressed flat into the lower corner of the windshield.",
  C + "hands folding a microfiber cloth over the flat blade of a plain silicone kitchen spatula, a small plain wooden ruler with no markings lying on the passenger seat, close-up.",
  C + "a hand calmly sliding the cloth-covered wand along the base of the windshield with a relaxed straight wrist, slow careful gesture.",
  C + "the lower corner of the windshield wiped clean right to the edge, the cloth-covered head of the wand resting against it, close-up.",
  C + "macro close-up of fingers stretching a rubber band around a microfiber cloth wrapped over the head of a windshield wand.",
  C + "macro close-up of white lint specks left on the glass, a hand pulling the linty cloth off the wand, a fresh folded microfiber cloth ready on the dashboard towel.",
 ],
 4: [
  C + "a hand spraying a light mist from a plain clear spray bottle onto a folded blue microfiber cloth held low in the other hand, well away from the windshield, the glass completely dry, close-up.",
  C + "a hand turning a plain spray bottle around to look at the blank white panel on its back, the dark tinted side window of the car just behind it, close-up.",
  C + "over the centre armrest, a hand pouring clear liquid from a small plain clear bottle into a plain empty spray bottle already half filled with water, a second plain clear bottle of water standing beside it, close-up.",
  C + "macro close-up of fingers pinching a folded blue microfiber cloth that is only slightly darker where it is damp, no drops falling from it.",
  C + "a hand wiping the inside of the windshield with the damp blue cloth in a straight horizontal line from side to side, parallel overlapping damp bands visible on the glass.",
  C + "one single light puff of mist landing on a folded blue microfiber cloth, the plain spray bottle still nearly full, close-up.",
  C + "a hand wiping one small section along the top edge of the windshield with the damp blue cloth, a dry yellow microfiber cloth held ready in the other hand.",
  C + "a hand laying the damp blue cloth down on the dashboard towel while the other hand lifts a clean dry yellow microfiber cloth toward the faintly damp glass.",
 ],
 5: [
  C + "a hand buffing the slightly damp inside of the windshield with a dry yellow microfiber cloth, the blue cloth just set down on the dashboard towel, close-up.",
  C + "half of the windshield buffed crystal clear, the other half still faintly damp and hazy, a hand with the dry yellow cloth right at the boundary.",
  C + "a hand buffing the glass with the yellow cloth in a vertical stroke from top to bottom, faint horizontal damp lines still visible on the part not yet buffed.",
  C + "a hand flipping a yellow microfiber cloth over to a clean side just in front of the glass, fingers light and relaxed, close-up.",
  C + "a hand holding a yellow microfiber cloth with a damp grey dirty patch, the other hand taking a fresh dry cloth from the passenger seat, a smeared patch on the glass behind.",
  C + "a hand making a slow, careful last pass with the dry yellow cloth across an almost perfect windshield, calm wide view.",
  C + "a perfectly transparent windshield with the trees outside sharp and clear, a hand lowering the yellow cloth, wide view.",
 ],
 6: [
  C + "a hand resting on top of the steering wheel, the other hand holding the folded yellow cloth, the clean windshield ahead, wide view from the driver's seat.",
  C + "the windshield seen from a very low sideways angle close to the dashboard with sunlight glancing through the glass, one faint cloudy haze patch showing, a fingertip pointing at it.",
  C + "a hand wiping one small cloudy patch of the windshield with the damp blue cloth, the dry yellow cloth held ready in the other hand, close-up.",
  C + "a fingertip wrapped in a cloth running along the lower edge of the windshield into the corner, close-up.",
  C + "a hand wiping the back of the rear-view mirror with a cloth, the band of small black dots along the top edge of the windshield clearly visible beside it, close-up.",
  C + "a hand clipping a plain black phone holder back onto the dashboard, a small plain black dashcam back in place on the glass near the mirror.",
  C + "seen from the passenger seat, a hand resting on the passenger side of the dashboard, the windshield viewed from this side with one faint streak catching the light.",
  C + "a spotless clear windshield, a hand lifting the small white towel off the grey dashboard, calm wide view.",
 ],
 7: [
  C + "macro close-up of a faint thin haze beginning to form on the inside of a clean windshield in glancing light, a fingertip hovering near it without touching.",
  C + "a fingertip stopped just short of the glass, one oily fingerprint visible on the inside of the windshield, close-up.",
  C + "a hand held flat in a stop gesture above an unlit plain white cigarette and a plain black vape pen lying on the centre console, close-up.",
  C + "a hand wiping the top of the grey dashboard with a damp microfiber cloth, a clean stripe through a light layer of dust, the windshield just above.",
  C + "a hand pushing a plain unlabelled aerosol can away, one patch of the dashboard unnaturally glossy and shiny and reflecting in the windshield above it.",
  C + "a hand pressing the window switch on the driver's door, the side window half lowered, bright summer trees outside.",
  C + "a hand tucking a folded yellow microfiber cloth into the door pocket, the windshield spotless, relaxed view.",
  C.replace("in the shade of trees", "at the roadside at sunrise") + "the low sun straight ahead seen through a perfectly clear windshield with no haze and no veil of glare, the road ahead sharp, a hand resting on top of the steering wheel.",
 ],
 8: [
  C + "a fingertip pointing at a stubborn cloudy hazy patch on the inside of the windshield in glancing light, close-up.",
  C + "a hand letting one single drop of clear dish soap fall from a small plain bottle onto a damp folded microfiber cloth, a plain clear bottle of water standing on the dashboard towel beside it, close-up.",
  C + "macro view along the top of the grey dashboard in warm light under the windshield, a faint hazy film on the glass directly above it, a fingertip pointing from the plastic up to the glass.",
 ],
 9: [
  C + "a fingertip pointing at a small star-shaped chip in the windshield seen from inside, the cleaning cloth lowered in the other hand.",
  X + "a hand pressing a short strip of clear tape over a small star-shaped chip on the outside of the windshield, close-up.",
  C + "close-up of the small black camera housing behind the rear-view mirror at the top of the windshield, a fingertip pointing at it.",
 ],
 10: [
  C + "a hand placing folded microfiber cloths sealed in a clear zip bag into the open glove box, close-up.",
  X + "a hand wiping the rubber edge of a lifted wiper blade with a damp cloth, a dark dirty line left on the cloth, close-up.",
  C + "in the passenger footwell, a hand sliding a dusty grey pleated cabin air filter out of its slot behind the open glove box, a clean white pleated filter held ready in the other hand, a closed plain booklet on the seat.",
 ],
}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "windshield.notes.json", "that cause streaks", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
