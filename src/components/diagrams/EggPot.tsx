// Schéma en coupe : les œufs à la coque / durs.
// Modes : "boil" (œufs descendus à la cuillère dans l'eau frémissante), "timer" (œuf coupé : le jaune passe de coulant à crémeux puis ferme
// pendant que l'aiguille tourne), "ring" (œuf trop cuit : cercle gris-vert autour du jaune), "ice" (œufs dans un bol d'eau glacée,
// la cuisson s'arrête), "peel" (coupe de l'œuf : poche d'air au gros bout, la coquille se fissure et se soulève de là).
import React from "react";
import { interpolate, Easing } from "remotion";
import { C } from "../../theme";
import { HAND } from "../brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.inOut(Easing.cubic);
/** Garde-fou des légendes : réduit le corps si le texte sortirait de la zone x 40–760 (viewBox large de 800). */
const fitSize = (text: string, size: number, x: number, anchor: "start" | "middle" | "end", vw = 800) => {
  const room = anchor === "middle" ? 2 * Math.min(x, vw - x) - 80 : anchor === "end" ? x - 40 : vw - x - 40;
  const est = text.length * size * 0.5;
  return est > room ? Math.max(18, Math.floor((size * room) / est)) : size;
};
const frac = (x: number) => ((x % 1) + 1) % 1;
const SHELL = "#C98F5E";
const EGGWHITE = "#FFFDF4";
const RUNNY = "#F08A1C";
const JAMMY = "#F7A928";
const FIRM = "#F6DE86";
const RING = "#8A9A7B";
const WATER_C = "#CFE9F2";

/** Contour d'un œuf, pointe en haut, gros bout en bas, centré en (cx, cy), demi-largeur s. */
const eggPath = (cx: number, cy: number, s: number) =>
  `M${cx} ${cy - 1.25 * s} C${cx + 0.7 * s} ${cy - 1.25 * s} ${cx + s} ${cy - 0.1 * s} ${cx + s} ${cy + 0.35 * s} ` +
  `C${cx + s} ${cy + 0.95 * s} ${cx + 0.55 * s} ${cy + 1.3 * s} ${cx} ${cy + 1.3 * s} ` +
  `C${cx - 0.55 * s} ${cy + 1.3 * s} ${cx - s} ${cy + 0.95 * s} ${cx - s} ${cy + 0.35 * s} ` +
  `C${cx - s} ${cy - 0.1 * s} ${cx - 0.7 * s} ${cy - 1.25 * s} ${cx} ${cy - 1.25 * s} Z`;

/** Un œuf entier (coquille brune) vu de côté. */
const Egg: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 24 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d={eggPath(0, 0, s)} fill={SHELL} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${-s * 0.5} ${-s * 0.2} q${s * 0.05} ${-s * 0.5} ${s * 0.35} ${-s * 0.7}`} stroke={C.white} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);

/** Volutes de chaleur. */
const Heat: React.FC<{ x: number; y: number; local: number; opacity?: number; n?: number; gap?: number }> = ({ x, y, local, opacity = 1, n = 3, gap = 44 }) => (
  <g opacity={opacity}>
    {Array.from({ length: n }, (_, i) => {
      const k = Math.sin(local / 8 + i) * 5;
      return <path key={i} d={`M${x + i * gap} ${y} q${-12 + k} -16 0 -32 t0 -32`} stroke={C.coral} strokeWidth={6} fill="none" strokeLinecap="round" />;
    })}
  </g>
);

export const EggPot: React.FC<{ mode: string; local: number; width?: number }> = ({ mode, local, width = 800 }) => {
  const label = (x: number, y: number, text: string, size = 40, color: string = C.ink, anchor: "start" | "middle" | "end" = "start") => (
    <text x={x} y={y} fontFamily={HAND} fontWeight={700} fontSize={fitSize(text, size, x, anchor)} fill={color} textAnchor={anchor}>
      {text}
    </text>
  );
  const svg = (children: React.ReactNode) => (
    <svg width={width} height={(width * 560) / 800} viewBox="0 0 800 560" style={{ display: "block" }}>
      {children}
    </svg>
  );

  // ---------- œuf coupé + minuteur : le jaune selon le temps ----------
  if (mode === "timer") {
    const p = interpolate(local, [12, 120], [0, 1], { ...clamp, easing: Easing.linear });
    const jam = interpolate(p, [0.3, 0.55], [0, 1], clamp);
    const firm = interpolate(p, [0.7, 0.92], [0, 1], clamp);
    const core = interpolate(p, [0.2, 0.62], [44, 0], clamp);
    const CX = 250;
    const CY = 318;
    const TX = 570;
    const TY = 318;
    const a = p * 2 * Math.PI - Math.PI / 2;
    const arc = (from: number, to: number, color: string) => {
      const a0 = from * 2 * Math.PI - Math.PI / 2;
      const a1 = to * 2 * Math.PI - Math.PI / 2;
      return <path d={`M${TX + Math.cos(a0) * 84} ${TY + Math.sin(a0) * 84} A84 84 0 0 1 ${TX + Math.cos(a1) * 84} ${TY + Math.sin(a1) * 84}`} stroke={color} strokeWidth={16} fill="none" strokeLinecap="round" />;
    };
    return svg(
      <>
        {label(400, 64, "The timer decides the yolk", 46, C.ink, "middle")}
        {/* œuf coupé en deux */}
        <path d={eggPath(CX, CY, 104)} fill={EGGWHITE} stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
        <circle cx={CX} cy={CY + 26} r={58} fill={RUNNY} />
        <circle cx={CX} cy={CY + 26} r={58} fill={JAMMY} opacity={jam} />
        <circle cx={CX} cy={CY + 26} r={58} fill={FIRM} opacity={firm} />
        <circle cx={CX} cy={CY + 26} r={core} fill="#E06A12" opacity={0.85} />
        <circle cx={CX} cy={CY + 26} r={58} fill="none" stroke={C.ink} strokeWidth={6} />
        {/* minuteur : un tour = douze minutes */}
        <circle cx={TX} cy={TY} r={104} fill={C.white} stroke={C.ink} strokeWidth={9} />
        {arc(6 / 12, 7 / 12, JAMMY)}
        {arc(10 / 12, 0.995, C.teal)}
        {Array.from({ length: 12 }, (_, i) => {
          const t = (i / 12) * 2 * Math.PI;
          return <path key={i} d={`M${TX + Math.cos(t) * 92} ${TY + Math.sin(t) * 92} L${TX + Math.cos(t) * 102} ${TY + Math.sin(t) * 102}`} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />;
        })}
        <path d={`M${TX} ${TY} L${TX + Math.cos(a) * 70} ${TY + Math.sin(a) * 70}`} stroke={C.coral} strokeWidth={9} strokeLinecap="round" />
        <circle cx={TX} cy={TY} r={10} fill={C.ink} />
        <path d={`M${TX - 16} ${TY - 118} h32`} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
        <g opacity={interpolate(p, [0.45, 0.55], [0, 1], clamp)}>{label(250, 506, "6–7 min: jammy", 40, C.coral, "middle")}</g>
        <g opacity={interpolate(p, [0.82, 0.92], [0, 1], clamp)}>{label(570, 506, "10–12 min: hard", 40, C.teal, "middle")}</g>
      </>,
    );
  }

  // ---------- œuf trop cuit : le cercle gris-vert ----------
  if (mode === "ring") {
    const ring = interpolate(local, [25, 105], [0, 1], { ...clamp, easing: ease });
    const CX = 400;
    const CY = 312;
    return svg(
      <>
        {label(400, 64, "Too long in the heat", 46, C.ink, "middle")}
        {label(400, 120, "A grey-green ring around the yolk", 38, C.teal, "middle")}
        <Heat x={128} y={400} local={local} />
        <Heat x={584} y={400} local={local} />
        <path d={eggPath(CX, CY, 112)} fill={EGGWHITE} stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
        <circle cx={CX} cy={CY + 28} r={64} fill={FIRM} />
        <circle cx={CX} cy={CY + 28} r={64 - ring * 7} fill="none" stroke={RING} strokeWidth={ring * 15} opacity={ring} />
        <circle cx={CX} cy={CY + 28} r={64} fill="none" stroke={C.ink} strokeWidth={6} />
        <g opacity={interpolate(local, [70, 100], [0, 1], clamp)}>
          <path d={`M620 250 Q560 262 ${CX + 72} ${CY + 6}`} stroke={C.coral} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d={`M${CX + 72} ${CY + 6} l26 -2 M${CX + 72} ${CY + 6} l12 -22`} stroke={C.coral} strokeWidth={7} strokeLinecap="round" />
        </g>
        {label(400, 528, "Harmless, but overcooked", 40, C.coral, "middle")}
      </>,
    );
  }

  // ---------- bol d'eau glacée : la cuisson s'arrête ----------
  if (mode === "ice") {
    const cool = interpolate(local, [20, 95], [0, 1], { ...clamp, easing: ease });
    const drop = interpolate(local, [4, 34], [0, 1], { ...clamp, easing: ease });
    const WATER = 250;
    const cubes = [0, 1, 2, 3, 4];
    return svg(
      <>
        {label(400, 64, "Straight into ice water", 46, C.ink, "middle")}
        {label(400, 120, "The cold stops the cooking", 38, C.teal, "middle")}
        {/* eau */}
        <path d={`M196 ${WATER} H604 Q596 440 500 452 H300 Q204 440 196 ${WATER} Z`} fill={WATER_C} />
        <path d={`M196 ${WATER} q26 ${-7 + Math.sin(local / 6) * 4} 51 0 t51 0 t51 0 t51 0 t51 0 t51 0 t51 0 t51 0`} stroke={C.teal} strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* bol en coupe */}
        <path d="M180 200 Q184 446 300 458 H500 Q616 446 620 200" fill="none" stroke={C.ink} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
        {/* œufs : le dernier descend dans le bol */}
        <Egg x={300} y={412} r={78} s={28} />
        <Egg x={400} y={416} r={96} s={28} />
        <Egg x={496} y={150 + drop * 258} r={70 + drop * 20} s={28} />
        {/* chaleur qui s'éteint */}
        <Heat x={282} y={372} local={local} opacity={(1 - cool) * 0.9} n={6} gap={44} />
        {/* glaçons */}
        {cubes.map((i) => (
          <rect key={i} x={222 + i * 76} y={WATER - 14 + Math.sin(local / 9 + i * 1.7) * 5} width={40} height={40} rx={8} fill={C.white} stroke={C.ink} strokeWidth={5} opacity={0.92} transform={`rotate(${i * 23 - 30 + Math.sin(local / 14 + i) * 6} ${242 + i * 76} ${WATER + 6})`} />
        ))}
        <g opacity={cool}>{label(400, 528, "At least five minutes", 40, C.coral, "middle")}</g>
      </>,
    );
  }

  // ---------- coupe de l'œuf : la poche d'air au gros bout ----------
  if (mode === "peel") {
    const crack = interpolate(local, [20, 55], [0, 1], { ...clamp, easing: ease });
    const lift = interpolate(local, [55, 115], [0, 1], { ...clamp, easing: ease });
    const S = 118;
    // L'œuf est couché : rotate(90) envoie le gros bout (bas du tracé) vers la gauche.
    return svg(
      <>
        {label(400, 64, "Start at the wide end", 46, C.ink, "middle")}
        {label(400, 120, "A small air pocket sits there", 38, C.teal, "middle")}
        <defs>
          <clipPath id="eggpot-peel-white">
            <path d={`M${-S} ${-1.4 * S} H${S} V${0.98 * S} Q0 ${1.12 * S} ${-S} ${0.98 * S} Z`} />
          </clipPath>
          <clipPath id="eggpot-peel-body">
            <rect x={-S - 20} y={-1.4 * S} width={2 * S + 40} height={2.3 * S} />
          </clipPath>
          <clipPath id="eggpot-peel-cap">
            <rect x={-S - 20} y={0.9 * S} width={2 * S + 40} height={0.6 * S} />
          </clipPath>
        </defs>
        <g transform="translate(420 312) rotate(90)">
          {/* intérieur : poche d'air (crème), blanc, jaune */}
          <path d={eggPath(0, 0, S - 8)} fill={C.paper} />
          <g clipPath="url(#eggpot-peel-white)">
            <path d={eggPath(0, 0, S - 13)} fill={EGGWHITE} stroke={C.muted} strokeWidth={3} />
          </g>
          <circle cx={0} cy={18} r={50} fill={JAMMY} stroke={C.ink} strokeWidth={5} />
          {/* coquille : le corps reste, la calotte du gros bout se soulève */}
          <g clipPath="url(#eggpot-peel-body)">
            <path d={eggPath(0, 0, S)} fill="none" stroke={SHELL} strokeWidth={15} />
            <path d={eggPath(0, 0, S + 7)} fill="none" stroke={C.ink} strokeWidth={4} />
          </g>
          <g transform={`translate(${-lift * 46} ${lift * 58}) rotate(${-lift * 24} 0 ${1.3 * S})`}>
            <g clipPath="url(#eggpot-peel-cap)">
              <path d={eggPath(0, 0, S)} fill="none" stroke={SHELL} strokeWidth={15} />
              <path d={eggPath(0, 0, S + 7)} fill="none" stroke={C.ink} strokeWidth={4} />
            </g>
            {/* fissures */}
            <g opacity={crack}>
              <path d={`M-52 ${1.16 * S} l12 16 l-14 10 M4 ${1.24 * S} l-8 14 l14 8 M56 ${1.14 * S} l-12 16 l12 12`} stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        </g>
        {/* flèche vers la poche d'air */}
        <g opacity={interpolate(local, [8, 28], [0, 1], clamp)}>
          <path d="M150 428 Q196 404 262 338" stroke={C.coral} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M262 338 l-26 6 M262 338 l-4 26" stroke={C.coral} strokeWidth={7} strokeLinecap="round" />
          {label(150, 470, "Air pocket", 38, C.coral, "middle")}
        </g>
        {label(470, 528, "The shell is not stuck here", 38, C.coral, "middle")}
      </>,
    );
  }

  // ---------- casserole en coupe : eau frémissante, œufs descendus à la cuillère ----------
  const L = 230;
  const R = 570;
  const TOP = 190;
  const BOT = 440;
  const WATER = TOP + 40;
  const down = interpolate(local, [14, 74], [0, 1], { ...clamp, easing: ease });
  const away = interpolate(local, [78, 108], [0, 1], { ...clamp, easing: ease });
  const bubbles = [0, 1, 2, 3, 4, 5, 6];
  const EX = 470;
  const ey = 150 + down * (BOT - 34 - 150);
  const sy = ey - away * 190;
  return svg(
    <>
      {label(400, 64, "Boil the water first", 46, C.ink, "middle")}
      {label(400, 120, "Then lower the eggs in gently", 38, C.teal, "middle")}
      {/* eau */}
      <rect x={L + 5} y={WATER} width={R - L - 10} height={BOT - WATER - 5} fill={WATER_C} />
      <path d={`M${L + 5} ${WATER} q28 ${-8 + Math.sin(local / 5) * 5} 56 0 t56 0 t56 0 t56 0 t56 0 t50 0`} stroke={C.teal} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* bulles */}
      {bubbles.map((i) => {
        const k = frac(local / 50 + i / 7);
        return <circle key={i} cx={L + 40 + i * 46} cy={BOT - 16 - k * (BOT - WATER - 30)} r={4 + (i % 3) * 2} fill="none" stroke={C.white} strokeWidth={4} opacity={1 - k * 0.6} />;
      })}
      {/* œufs déjà au fond */}
      <Egg x={L + 62} y={BOT - 34} r={84} />
      <Egg x={L + 150} y={BOT - 34} r={98} />
      {/* œuf descendu sur la cuillère */}
      <Egg x={EX} y={ey} r={90} />
      <g>
        <path d={`M${EX + 6} ${sy + 30} L${EX + 150} ${sy - 150}`} stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
        <path d={`M${EX - 44} ${sy + 22} q44 26 88 0`} fill="none" stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
      </g>
      {/* casserole */}
      <path d={`M${L} ${TOP} V${BOT} H${R} V${TOP}`} fill="none" stroke={C.ink} strokeWidth={10} strokeLinejoin="round" />
      <path d={`M${L} ${TOP + 30} H${L - 70}`} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
      {/* plaque chaude */}
      <path d={`M${L - 10} 468 H${R + 10}`} stroke={C.coral} strokeWidth={10} strokeLinecap="round" />
      <g opacity={interpolate(local, [70, 95], [0, 1], clamp)}>{label(400, 528, "Now start the timer", 40, C.coral, "middle")}</g>
    </>,
  );
};
