#!/usr/bin/env python3
"""Plans de l'épisode « How to Cook Salmon in a Pan ». Annotations dans cook_salmon.notes.json."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-12-16-cook-salmon-in-a-pan"
K = "In a warm home kitchen with a stainless steel gas range, a butcher-block wooden counter and a white tile backsplash: "
TAIL = ("Photorealistic photograph for a practical home cooking how-to video, soft natural daylight. Adult hands, rolled-up sleeves of a dark navy-blue cotton shirt, "
        "only hands and forearms in the frame, no head, no face. 16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
HERO = (K + "two pan-seared salmon fillets with golden brown, crisp skin facing up in a stainless steel skillet, a hand lifting one fillet with a flat metal spatula to show the moist pink flesh on its side, "
        "a lemon half beside the pan, three-quarter view.")
YOUNEED = ("Flat lay photographed from directly above on a butcher-block wooden surface, items neatly arranged with clear space between them: two raw skin-on salmon fillets with bright orange flesh on a white plate, "
           "an empty stainless steel skillet, a plain glass bottle of pale golden cooking oil with no label, a flat metal spatula, a plain white roll of paper towels and a small bowl of salt.")
MISTAKES = [
 K + "a raw salmon fillet covered in visible water droplets being lowered by hand into a stainless steel skillet on a burner that is turned off, no sizzle, no steam, the oil lying flat and still, close-up.",
 K + "a flat metal spatula prying up a salmon fillet too early in a stainless steel skillet, the pale skin torn and half of it left stuck to the bottom of the pan, close-up.",
 K + "a fork breaking apart an overcooked salmon fillet on a white plate, the flesh pale, dry and chalky, thick white patches of cooked protein on its surface, close-up.",
]
P = {
 1: [
  K + "two raw skin-on salmon fillets of the same size lying side by side on a white plate, bright orange flesh up, a hand setting the plate down on the counter.",
  K + "close-up side view of a hand holding one raw salmon fillet between thumb and index finger to show how thick it is, the second fillet of the same thickness on the plate behind.",
  K + "a thin, tapered raw salmon tail piece lying next to a thick, even raw salmon fillet on a wooden cutting board, a finger pointing at the thin tail piece.",
  K + "close-up of a hand pulling a fine white pin bone out of the orange flesh of a raw salmon fillet with small metal tweezers, a fingertip of the other hand resting on the flesh.",
  K + "two raw skin-on salmon fillets resting on a white plate on the wooden counter, away from the stove, a hand placing a small round mechanical kitchen timer with a plain blank face beside the plate.",
  K + "a hand taking a white plate with two raw salmon fillets out of an open refrigerator, a light cold mist around the plate.",
  K + "a raw salmon fillet held in one hand next to a kitchen sink with the tap turned off and dry, the other hand raised flat in a stop gesture.",
  K + "close-up of water splashing off a raw salmon fillet held under a running kitchen tap, droplets flying onto the edge of the sink and the counter around it.",
 ],
 2: [
  K + "hands patting a raw salmon fillet dry with a folded white paper towel on a wooden cutting board, the second fillet waiting beside it.",
  K + "close-up of a hand pressing a white paper towel firmly onto the silver skin of a raw salmon fillet turned skin side up on a cutting board.",
  K + "extreme close-up of one small rectangular portion-size raw salmon fillet, about the size of a hand, turned skin side up on a cutting board, its silver skin covered in small glistening water droplets.",
  K + "a raw salmon fillet lying skin side down in a stainless steel skillet surrounded by a cloud of white steam and small pools of bubbling water, the skin pale and limp at the edge, close-up.",
  K + "a hand holding up a damp, crumpled white paper towel while the other hand tears a fresh sheet from a plain white roll, two raw salmon fillets on the cutting board below.",
  K + "close-up of a fingertip touching the dry, matte silver skin of one small rectangular portion-size raw salmon fillet, about the size of a hand, turned skin side up on a cutting board.",
  K + "close-up of the back edge of a kitchen knife being dragged flat across the silver skin of one small rectangular portion-size raw salmon fillet, about the size of a hand,, a thin line of moisture collecting in front of the blade.",
  K + "two dry raw salmon fillets, skin side up, on a cutting board beside the gas range, an empty stainless steel skillet on the burner and a small bowl of salt beside the board.",
 ],
 3: [
  K + "a hand turning the knob of the gas range, an empty stainless steel skillet sitting over a medium blue gas flame.",
  K + "a stainless steel skillet and a black cast iron skillet side by side on the gas range, seen from above, a hand resting on the handle of the stainless steel skillet.",
  K + "a hand pouring a tablespoon of pale golden oil from a metal measuring spoon into a hot stainless steel skillet on the gas range.",
  K + "close-up of a thin layer of oil shimmering with fine ripples as it flows across the bottom of a tilted stainless steel skillet over a blue gas flame.",
  K + "fingers sprinkling salt from above onto two raw salmon fillets on a cutting board right next to the gas range, a skillet of shimmering oil on the burner behind.",
  K + "close-up of one small rectangular portion-size raw salmon fillet, about the size of a hand, turned skin side up on a cutting board, salt crystals on its silver skin with tiny beads of moisture forming around the crystals.",
  K + "a hand lifting a stainless steel skillet a little above the gas burner, thin wisps of grey smoke rising from the oil in the pan.",
  K + "a spatula trying to lift a salmon fillet whose pale skin is glued to the bottom of a stainless steel skillet with flat, still oil, no sizzle, close-up.",
 ],
 4: [
  K + "a hand lowering a raw salmon fillet, silver skin side down, into a stainless steel skillet of shimmering oil, the far end of the fillet touching the pan last, tilted away from the cook.",
  K + "close-up of a salmon fillet lying skin side down in a stainless steel skillet, raw orange flesh on top, small lively oil bubbles sizzling all around its edge.",
  K + "low side view close-up of a salmon fillet skin side down in a stainless steel skillet, both ends of the fillet curling upward off the pan, a gap visible under its edges.",
  K + "a hand pressing a flat metal spatula gently down on top of a salmon fillet lying skin side down in a stainless steel skillet, oil sizzling around it.",
  K + "low side view close-up of a salmon fillet held completely flat against the bottom of a stainless steel skillet by a flat metal spatula, no gap under the skin.",
  K + "seen from above, two salmon fillets skin side down in a stainless steel skillet with clear space between them, raw orange flesh on top, a hand lifting the spatula away.",
  K + "two salmon fillets cooking undisturbed skin side down in a stainless steel skillet on the gas range, a hand resting the spatula on a small plate on the counter beside the range.",
  K + "two salmon fillets skin side down in a stainless steel skillet over a blue gas flame, the lowest edge of the flesh just starting to turn pale pink, hands resting on the counter, waiting.",
 ],
 5: [
  K + "two salmon fillets cooking skin side down in a stainless steel skillet, raw orange flesh on top, a small round mechanical kitchen timer with a plain blank face on the counter beside the range.",
  K + "a hand turning the knob of the gas range down slightly, two salmon fillets cooking skin side down in a stainless steel skillet above a blue flame.",
  K + "low side view close-up of one small rectangular portion-size salmon fillet, about the size of a hand, cooking skin side down in a shiny stainless steel skillet, raw orange flesh facing up, silver skin against the pan, the camera level with the side of the fillet, nothing touching the fish.",
  K + "low side view close-up of one small rectangular portion-size salmon fillet, about the size of a hand, cooking skin side down in a shiny stainless steel skillet, orange flesh facing up, the lower half of its side pale opaque pink and the upper half still dark glossy orange, a clear line between the two colors.",
  K + "low side view close-up of one small rectangular portion-size salmon fillet, about the size of a hand, cooking skin side down in a shiny stainless steel skillet, flesh facing up, almost all of its side pale opaque pink, only a thin dark orange band left at the very top, a metal spatula held ready beside it.",
  K + "close-up of a salmon fillet skin side down in a stainless steel skillet, the browned crisp edge of the skin visible against the pan, the top of the flesh still glossy and moist.",
  K + "the corner of a flat metal spatula gently nudging the edge of a salmon fillet cooking skin side down in a stainless steel skillet, the fillet not moving, close-up.",
  K + "a hand holding a flat metal spatula still in the air above two salmon fillets cooking skin side down in a stainless steel skillet.",
 ],
 6: [
  K + "a thin flat metal spatula sliding under a salmon fillet and turning it over in a stainless steel skillet, the golden skin coming into view.",
  K + "close-up of two flipped salmon fillets in a stainless steel skillet, golden brown, crisp, blistered skin facing up.",
  K + "two salmon fillets, golden crisp skin side up, cooking flesh side down in a stainless steel skillet over a blue gas flame, a small round mechanical kitchen timer with a plain blank face on the counter.",
  K + "side view close-up of one small rectangular portion-size salmon fillet, about the size of a hand, flipped in a shiny stainless steel skillet, crisp golden skin on top, its side pale opaque pink from top to bottom, cooking flesh side down.",
  K + "a hand tilting a stainless steel skillet and spooning foaming golden butter over two salmon fillets with crisp golden skin facing up.",
  K + "close-up of two salmon fillets with crisp golden skin facing up in a shiny stainless steel skillet, small white beads of cooked protein visible along the pale pink sides of the fillets.",
  K + "close-up of a cooked salmon fillet in a stainless steel skillet with several soft white patches of cooked protein along its side, a fingertip pointing at one of them.",
  K + "a hand moving a stainless steel skillet with two salmon fillets, golden skin side up, from the lit burner onto an unlit burner of the gas range.",
  K + "two cooked salmon fillets with golden crisp skin facing up in a stainless steel skillet off the heat, a hand holding an instant-read probe thermometer with a plain blank display beside the pan.",
 ],
 7: [
  K + "a hand pushing the metal probe of an instant-read thermometer with a plain blank display sideways into the thickest part of a cooked salmon fillet with golden skin on top, in a stainless steel skillet.",
  K + "close-up of the thin metal probe of an instant-read thermometer with a plain blank display inserted into the center of the side of a cooked salmon fillet, golden crisp skin on top.",
  K + "a cooked salmon fillet with golden crisp skin facing up in a stainless steel skillet, a hand picking up a plain metal fork from the counter beside the range.",
  K + "the tines of a metal fork pressing gently into the thickest part of a cooked salmon fillet in a skillet, close-up.",
  "Macro close-up of a metal fork separating large moist flakes of cooked salmon, the flesh opaque pale pink all the way through.",
  K + "a flat metal spatula setting a cooked salmon fillet, golden crisp skin facing up, onto a warm white plate, the second fillet already on the plate.",
  K + "two cooked salmon fillets resting on a white plate on the wooden counter, golden crisp skin facing up, a light wisp of steam, hands resting beside the plate.",
  K + "a hand squeezing a lemon half over the side of a cooked salmon fillet with golden crisp skin on a white plate, green vegetables beside it.",
  K + "a spoon pouring pale yellow butter sauce onto the plate next to a cooked salmon fillet, the golden crisp skin on top left dry and untouched, close-up.",
 ],
 8: [
  K + "a cooked salmon fillet with torn, patchy skin on a white plate next to a stainless steel skillet with bits of skin stuck to it, a hand holding a spatula above the plate.",
  K + "a flat metal spatula stopped at the edge of a salmon fillet whose skin is still stuck to a stainless steel skillet, the hand holding back and waiting, close-up.",
  K + "a cooked salmon fillet on a plate turned skin side up, the skin pale, soft and wrinkled, a hand pressing a paper towel on a raw fillet on the cutting board behind.",
  K + "a hand turning the knob of the gas range down to a smaller flame, a salmon fillet in the skillet with a dark, almost black edge of skin and raw orange flesh on top.",
  K + "close-up of a cooked salmon fillet in a stainless steel skillet with many white patches of cooked protein along its sides.",
 ],
 9: [
  K + "two cooked salmon fillets resting on a white plate, golden skin up, beside the gas range, the empty stainless steel skillet with browned bits still on the burner.",
  K + "a hand carefully pouring used oil from a stainless steel skillet into a small heatproof bowl on the counter.",
  K + "a wooden spoon stirring foaming butter with a crushed garlic clove in a stainless steel skillet, a hand squeezing a lemon half over the pan.",
  K + "a spoon pouring golden lemon butter sauce onto a white plate around a cooked salmon fillet, the crisp golden skin on top left dry, close-up.",
  K + "fingers rubbing a reddish-brown spice mix onto the orange flesh side of a raw salmon fillet on a cutting board, a small bowl of the spice mix beside it.",
  K + "a spatula turning a skinless salmon fillet in a stainless steel skillet, the seared side golden brown, the edges pale pink.",
 ],
 10: [
  K + "a cooked salmon fillet on a white plate on the wooden counter, a hand bringing an empty clear glass container with its lid next to the plate.",
  K + "a hand placing a closed clear glass container holding a cooked salmon fillet on a shelf inside an open refrigerator.",
  K + "a hand taking a closed clear glass container holding a cooked salmon fillet out of an open refrigerator, shelves with fresh vegetables behind.",
  K + "a fork flaking cold cooked salmon over a bowl of green salad with rice and cucumber on the wooden counter, close-up.",
  K + "a hand placing a lid on a stainless steel skillet containing a cooked salmon fillet over a very low blue gas flame, light steam escaping under the lid.",
 ],
}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "cook_salmon.notes.json", "that dry out a good fillet", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
