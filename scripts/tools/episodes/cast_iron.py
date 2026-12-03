#!/usr/bin/env python3
"""Plans de l'épisode « How to Clean a Cast Iron Skillet ». Annotations dans cast_iron.notes.json."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from _plan import build
from _auto import pair
ID = "2026-11-03-clean-cast-iron-skillet"
PAN = "a plain black cast iron skillet with one long handle"
K = "In a bright kitchen, on a light wooden countertop next to a window: "
SINK = "In a bright kitchen, at a white ceramic sink set into a light wooden countertop: "
STOVE = "In a bright kitchen, on a plain stainless steel gas stove set into a light wooden countertop: "
TAIL = ("Photorealistic photograph for a practical home how-to video, soft natural daylight. Adult hands, rolled-up sleeves of a rust-orange cotton shirt, "
        "only hands and forearms in the frame, no head, no face. Plain objects with no brand and no label. 16:9 landscape format. No text, no letters, no numbers, no brand names, no logos, no watermark.")
HERO = (K + "a hand holding the handle of a clean, deep black, smoothly seasoned plain cast iron skillet with one long handle, the empty cooking surface catching the window light, "
        "a small white bowl of coarse salt and a folded plain white towel beside it, three-quarter view.")
YOUNEED = ("Flat lay photographed from directly above on a light wood surface, items neatly arranged with clear space between them: a small plain white bowl filled with coarse salt, "
           "a small plain clear glass bottle of golden cooking oil with no label, a folded plain white lint-free cotton towel, "
           "and a stiff wooden dish brush with natural bristles next to a small plain plastic pan scraper. No packaging, no labels.")
MISTAKES = [
 SINK + PAN + " left soaking under the water in the sink filled with greyish dishwater, orange rust spots starting on its rim and handle, a hand letting go of the handle, close-up.",
 "In a bright kitchen, in front of an open dishwasher with its lower rack pulled out: a hand placing " + PAN + " on the rack between plain white plates, close-up.",
 "In a bright kitchen, in front of an open light wooden cupboard: a hand putting " + PAN + " that is still wet, with clear water droplets on its surface, onto the cupboard shelf, close-up.",
]
P = {
 1: [
  STOVE + "a hand lifting " + PAN + " off the burner by its handle right after cooking, a few browned food bits in the pan, a light haze of steam above it, close-up.",
  SINK + "hot water running from the tap into " + PAN + ", one hand holding the handle while the other scrubs the loose food bits with a stiff wooden brush, light steam rising, close-up.",
  SINK + "a hand rinsing " + PAN + " under the running tap, the loose food residue sliding off the warm cooking surface with the water, close-up.",
  STOVE + PAN + " resting on the switched-off burner with smoke rising from it, an open hand held still above it in a calm wait gesture, the sink tap visible in the background.",
 ],
 2: [
  K + "a hand pouring a generous handful of coarse salt into " + PAN + " with a few stuck-on browned bits, a small splash of water glistening in the bottom, close-up.",
  K + "a hand rubbing coarse salt around the inside of " + PAN + " in small circles with a folded plain white towel, the other hand holding the handle, close-up from above.",
  K + "macro close-up of coarse salt grains being rubbed over a stuck-on browned bit on the black cooking surface of a cast iron skillet with a folded white towel, a plain steel scouring pad lying unused on the countertop beside the pan.",
  K + "close-up from above of " + PAN + " filled with coarse salt that has turned brown and dirty, a fingertip pointing at the brown salt.",
  SINK + "a hand rinsing brown salt out of " + PAN + " under the running tap, the clean black surface appearing, close-up.",
  K + "macro close-up of one stubborn burnt patch still stuck on the black cooking surface of a rinsed cast iron skillet, a fingertip pointing at it.",
 ],
 3: [
  K + "a plain wooden spatula pushing against a burnt, stuck-on layer of food in " + PAN + " without moving it, close-up.",
  STOVE + PAN + " on a lit burner with a shallow layer of water gently simmering inside, small bubbles and light steam, close-up.",
  STOVE + "a hand nudging the loosened burnt layer with a plain wooden spatula in the simmering water of " + PAN + ", dark flakes lifting off the bottom, close-up.",
  SINK + "a hand tilting " + PAN + " by its handle and pouring the cloudy hot water out into the sink, close-up.",
  SINK + PAN + " sitting in the sink with still water left standing inside it, an open hand held above it in a firm stop gesture, close-up.",
 ],
 4: [
  K + "two hands drying the inside of " + PAN + " with a folded plain white cotton towel, the gas stove visible just behind it, close-up.",
  STOVE + "macro close-up of the dark, slightly damp cooking surface of " + PAN + " on a lit burner, tiny wisps of steam rising from the iron as the last moisture evaporates.",
  STOVE + "fingertips lightly touching the end of the handle of " + PAN + " on the burner, the cooking surface looking dull, matte and completely dry, close-up.",
  K + "macro close-up of orange rust spots and a few water droplets on the black cooking surface of a cast iron skillet, a fingertip pointing at the rust.",
  K + "a hand setting a small plain clear glass bottle of golden oil and a metal teaspoon down next to the dry, warm " + PAN[2:] + ", close-up.",
 ],
 5: [
  K + "a hand pouring golden oil from a metal teaspoon into the middle of the dry " + PAN[2:] + ", a small plain glass bottle of oil beside it, close-up.",
  K + "a hand spreading oil with a folded white paper towel over the whole inside of " + PAN + ", up the sides and toward the handle, the surface glistening, close-up from above.",
  K + "a hand wiping the inside of " + PAN + " firmly with a fresh, clean, folded white paper towel, the used oily paper towel lying on the countertop beside the pan, close-up.",
  K + "macro close-up of the cooking surface of " + PAN + " looking dark and satin with only the faintest sheen, a fingertip gliding lightly across it.",
  K + "close-up of " + PAN + " whose cooking surface looks very shiny and wet with a visible pool of oil, a fingertip pointing at the excess oil.",
 ],
 6: [
  STOVE + "one hand setting the lightly oiled " + PAN[2:] + " on the burner while the other hand turns a plain unmarked stove knob, a blue flame under the pan, close-up.",
  STOVE + "a faint thin wisp of smoke rising from the empty " + PAN[2:] + " on a lit burner, backlit by the window light, close-up.",
  STOVE + "macro close-up of the cooking surface of " + PAN + " on a lit burner, the thin film of oil darkening on the iron, a faint haze of smoke just above the surface.",
  STOVE + "a hand turning a plain unmarked stove knob to off, the flame under " + PAN + " gone out, the last trace of smoke fading above the pan, close-up.",
  STOVE + "close-up of the cooking surface of " + PAN + " with a deep, glassy, even black finish reflecting the window light.",
  STOVE + PAN + " resting on the switched-off burner, a hand opening the door of a light wooden cupboard beside the stove, an empty dry shelf visible inside.",
 ],
 7: [
  "In a bright kitchen, in front of an open light wooden cupboard: a hand placing the cool, clean, dry " + PAN[2:] + " onto a dry wooden shelf, close-up.",
  "In a bright kitchen, in front of an open light wooden cupboard: a hand sliding a white paper towel between " + PAN + " and a smaller plain pan stacked inside it on the shelf, a plain pan lid set aside next to them, close-up.",
  "In a bright kitchen: an open cupboard directly under the sink showing the drain pipes, right next to the closed door of a plain dishwasher, a hand holding " + PAN + " by its handle away from the cupboard, the other hand open in a stop gesture.",
  "In a bright kitchen, in front of an open light wooden cupboard: a hand lifting the clean, well-seasoned " + PAN[2:] + " off the shelf by its handle, the gas stove visible beside it, close-up.",
 ],
}
S = pair(ID, P)
build(ID, TAIL, HERO, YOUNEED, MISTAKES, S, "cast_iron.notes.json", "that ruin more skillets than anything else", youneed_focus=(0.5, 0.5), mistakes_focus=[[0.5, 0.5]] * 3)
