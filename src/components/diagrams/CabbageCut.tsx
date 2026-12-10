// Schéma animé : le chou vert.
// Modes : "core" (tête coupée en quatre quartiers, le trognon reste au coin de chaque quartier), "roast" (quartiers sur la plaque, le dessous brunit),
// "pan" (poêle large : les lanières verdissent puis dorent), "boil" (casserole : le chou haché tombe dans l'eau bouillante),
// "timer" (cadran : tendre entre 3 et 5 minutes, gris et malodorant bien après).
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
const LEAF = "#7FC15E";
const LEAF_DARK = "#4E9A3E";
const PALE = "#E8F2C8";
const GOLD = "#D9A441";
const BROWN = "#A8672A";
const MUSH = "#8A9A7B";
const WATER_C = "#CFE9F2";

/** Mélange linéaire de deux couleurs #rrggbb. */
const mix = (a: string, b: string, t: number) => {
  const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  const k = Math.max(0, Math.min(1, t));
  const c = (i: number) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * k);
  return `rgb(${c(0)},${c(1)},${c(2)})`;
};

/** Volutes de chaleur. */
const Heat: React.FC<{ x: number; y: number; local: number; opacity?: number; n?: number; gap?: number }> = ({ x, y, local, opacity = 1, n = 3, gap = 44 }) => (
  <g opacity={opacity}>
    {Array.from({ length: n }, (_, i) => {
      const k = Math.sin(local / 8 + i) * 5;
      return <path key={i} d={`M${x + i * gap} ${y} q${-12 + k} -16 0 -32 t0 -32`} stroke={C.coral} strokeWidth={6} fill="none" strokeLinecap="round" />;
    })}
  </g>
);

/** Une tête de chou vue en coupe : cercle, couches de feuilles, trognon clair au centre. */
const Head: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={LEAF} />
    <circle cx={cx} cy={cy} r={r * 0.8} fill="none" stroke={LEAF_DARK} strokeWidth={6} />
    <circle cx={cx} cy={cy} r={r * 0.58} fill="none" stroke={LEAF_DARK} strokeWidth={6} />
    <circle cx={cx} cy={cy} r={r * 0.36} fill="none" stroke={LEAF_DARK} strokeWidth={6} />
    <circle cx={cx} cy={cy} r={r * 0.17} fill={PALE} />
  </g>
);

export const CabbageCut: React.FC<{ mode: string; local: number; width?: number }> = ({ mode, local, width = 800 }) => {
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

  // ---------- la tête coupée en quatre : le trognon reste au coin de chaque quartier ----------
  if (mode === "core") {
    const CX = 400;
    const CY = 300;
    const R = 140;
    const v = interpolate(local, [8, 30], [0, 1], { ...clamp, easing: ease });
    const h = interpolate(local, [30, 52], [0, 1], { ...clamp, easing: ease });
    const sep = interpolate(local, [58, 86], [0, 1], { ...clamp, easing: ease });
    const hi = interpolate(local, [88, 106], [0, 1], clamp);
    const D = 26;
    const quads = [
      { id: "cabbagecut-q0", x: CX - R - 10, y: CY - R - 10, dx: -D, dy: -D },
      { id: "cabbagecut-q1", x: CX, y: CY - R - 10, dx: D, dy: -D },
      { id: "cabbagecut-q2", x: CX - R - 10, y: CY, dx: -D, dy: D },
      { id: "cabbagecut-q3", x: CX, y: CY, dx: D, dy: D },
    ];
    return svg(
      <>
        <defs>
          {quads.map((q) => (
            <clipPath key={q.id} id={q.id}>
              <rect x={q.x} y={q.y} width={R + 10} height={R + 10} />
            </clipPath>
          ))}
        </defs>
        {label(400, 64, "One head, four wedges", 46, C.ink, "middle")}
        {quads.map((q) => (
          <g key={q.id} transform={`translate(${q.dx * sep} ${q.dy * sep})`}>
            <g clipPath={`url(#${q.id})`}>
              <Head cx={CX} cy={CY} r={R} />
            </g>
          </g>
        ))}
        {/* contour de la tête avant la coupe */}
        <circle cx={CX} cy={CY} r={R} fill="none" stroke={C.ink} strokeWidth={9} opacity={1 - sep} />
        {/* traits de coupe */}
        <path d={`M${CX} ${CY - R - 24} V${CY - R - 24 + v * (2 * R + 48)}`} stroke={C.coral} strokeWidth={7} strokeDasharray="14 12" strokeLinecap="round" opacity={1 - sep} />
        <path d={`M${CX - R - 24} ${CY} H${CX - R - 24 + h * (2 * R + 48)}`} stroke={C.coral} strokeWidth={7} strokeDasharray="14 12" strokeLinecap="round" opacity={1 - sep} />
        {/* le trognon de chaque quartier s'entoure */}
        {quads.map((q) => (
          <circle key={q.id} cx={CX + q.dx * sep + (q.dx < 0 ? -8 : 8)} cy={CY + q.dy * sep + (q.dy < 0 ? -8 : 8)} r={22 * hi} fill="none" stroke={C.coral} strokeWidth={6} opacity={hi} />
        ))}
        <g opacity={hi}>{label(400, 520, "The core holds each wedge together", 40, C.coral, "middle")}</g>
      </>,
    );
  }

  // ---------- plaque au four : le dessous des quartiers brunit ----------
  if (mode === "roast") {
    const t = interpolate(local, [14, 110], [0, 1], { ...clamp, easing: Easing.linear });
    const base = mix(LEAF, GOLD, t * 1.2);
    const edge = mix(LEAF_DARK, BROWN, t);
    const TRAY = 400;
    const hump = (cx: number) => (
      <g>
        <path d={`M${cx - 96} ${TRAY} Q${cx - 100} ${TRAY - 118} ${cx} ${TRAY - 128} Q${cx + 100} ${TRAY - 118} ${cx + 96} ${TRAY} Z`} fill={LEAF} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
        <path d={`M${cx - 70} ${TRAY - 50} Q${cx} ${TRAY - 96} ${cx + 70} ${TRAY - 50}`} fill="none" stroke={LEAF_DARK} strokeWidth={6} strokeLinecap="round" />
        <path d={`M${cx - 52} ${TRAY - 20} Q${cx} ${TRAY - 56} ${cx + 52} ${TRAY - 20}`} fill="none" stroke={LEAF_DARK} strokeWidth={6} strokeLinecap="round" />
        {/* dessous qui brunit */}
        <path d={`M${cx - 96} ${TRAY - 2} H${cx + 96}`} stroke={base} strokeWidth={20} strokeLinecap="round" />
        <path d={`M${cx - 96} ${TRAY - 2} Q${cx - 98} ${TRAY - 48} ${cx - 82} ${TRAY - 70}`} fill="none" stroke={edge} strokeWidth={14} strokeLinecap="round" opacity={t} />
        <path d={`M${cx + 96} ${TRAY - 2} Q${cx + 98} ${TRAY - 48} ${cx + 82} ${TRAY - 70}`} fill="none" stroke={edge} strokeWidth={14} strokeLinecap="round" opacity={t} />
      </g>
    );
    return svg(
      <>
        {label(400, 64, "A hot oven browns the edges", 46, C.ink, "middle")}
        {/* four : cadre + résistance du haut */}
        <path d="M110 150 H690 V470 H110 Z" fill="none" stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
        <path d="M150 172 H650" stroke={C.coral} strokeWidth={10} strokeLinecap="round" />
        <Heat x={190} y={300} local={local} opacity={0.5 + 0.5 * t} n={5} gap={90} />
        {/* plaque */}
        <path d={`M150 ${TRAY} H650`} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
        {hump(260)}
        {hump(540)}
        <g opacity={interpolate(local, [60, 90], [0, 1], clamp)}>{label(400, 528, "Space between wedges, so they brown", 38, C.teal, "middle")}</g>
      </>,
    );
  }

  // ---------- poêle large : les lanières verdissent puis dorent ----------
  if (mode === "pan") {
    const t = interpolate(local, [16, 110], [0, 1], { ...clamp, easing: Easing.linear });
    const col = mix(LEAF, GOLD, t);
    const L = 160;
    const R = 640;
    const FLOOR = 400;
    const strips = Array.from({ length: 11 }, (_, i) => i);
    const stir = Math.sin(local / 7) * 30;
    return svg(
      <>
        {label(400, 64, "A wide pan, a little room", 46, C.ink, "middle")}
        {/* lanières */}
        {strips.map((i) => {
          const x = L + 44 + i * 40;
          const y = FLOOR - 14 - (i % 3) * 5;
          return <path key={i} d={`M${x - 20} ${y} q10 -26 20 -6 t24 -4`} stroke={col} strokeWidth={12} fill="none" strokeLinecap="round" />;
        })}
        {strips.slice(0, 6).map((i) => {
          const x = L + 70 + i * 66;
          return <path key={i} d={`M${x - 18} ${FLOOR - 40} q12 -26 22 -6 t22 -2`} stroke={col} strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.9} />;
        })}
        {/* cuillère en bois */}
        <g transform={`translate(${400 + stir} ${FLOOR - 60}) rotate(-28)`}>
          <path d="M0 0 L0 -170" stroke="#B98A52" strokeWidth={13} strokeLinecap="round" />
          <ellipse cx={0} cy={6} rx={24} ry={14} fill="#B98A52" stroke={C.ink} strokeWidth={4} />
        </g>
        {/* poêle */}
        <path d={`M${L} ${FLOOR - 72} L${L + 24} ${FLOOR + 12} H${R - 24} L${R} ${FLOOR - 72}`} fill="none" stroke={C.ink} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
        <path d={`M${R} ${FLOOR - 56} H${R + 100}`} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
        {/* feu */}
        <path d={`M${L + 30} ${FLOOR + 40} H${R - 30}`} stroke={C.coral} strokeWidth={10} strokeLinecap="round" />
        <Heat x={L + 80} y={FLOOR + 104} local={local} opacity={0.8} n={6} gap={64} />
        <g opacity={interpolate(t, [0.45, 0.8], [0, 1], clamp)}>{label(400, 116, "Golden edges, soft inside", 40, C.coral, "middle")}</g>
      </>,
    );
  }

  // ---------- casserole : le chou haché tombe dans l'eau qui bout ----------
  if (mode === "boil") {
    const L = 230;
    const R = 570;
    const TOP = 190;
    const BOT = 440;
    const WATER = TOP + 40;
    const bubbles = [0, 1, 2, 3, 4, 5, 6];
    const pieces = [0, 1, 2, 3, 4];
    return svg(
      <>
        {label(400, 64, "Into the water, timer on", 46, C.ink, "middle")}
        <rect x={L + 5} y={WATER} width={R - L - 10} height={BOT - WATER - 5} fill={WATER_C} />
        <path d={`M${L + 5} ${WATER} q28 ${-8 + Math.sin(local / 5) * 5} 56 0 t56 0 t56 0 t56 0 t56 0 t50 0`} stroke={C.teal} strokeWidth={6} fill="none" strokeLinecap="round" />
        {bubbles.map((i) => {
          const k = frac(local / 50 + i / 7);
          return <circle key={i} cx={L + 40 + i * 46} cy={BOT - 16 - k * (BOT - WATER - 30)} r={4 + (i % 3) * 2} fill="none" stroke={C.white} strokeWidth={4} opacity={1 - k * 0.6} />;
        })}
        {/* morceaux de chou : ils tombent puis flottent */}
        {pieces.map((i) => {
          const start = 6 + i * 10;
          const d = interpolate(local, [start, start + 26], [0, 1], { ...clamp, easing: ease });
          const x = L + 70 + i * 60;
          const y = 100 + d * (WATER + 36 + (i % 2) * 40 - 100) + Math.sin(local / 9 + i) * 3 * d;
          return <path key={i} d={`M${x - 24} ${y} q10 -26 24 -4 t26 -2 q2 20 -22 24 t-28 -14 Z`} fill={LEAF} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />;
        })}
        <path d={`M${L} ${TOP} V${BOT} H${R} V${TOP}`} fill="none" stroke={C.ink} strokeWidth={10} strokeLinejoin="round" />
        <path d={`M${L} ${TOP + 30} H${L - 70}`} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${R} ${TOP + 30} H${R + 70}`} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
        <path d={`M${L - 10} 468 H${R + 10}`} stroke={C.coral} strokeWidth={10} strokeLinecap="round" />
        <g opacity={interpolate(local, [70, 95], [0, 1], clamp)}>{label(400, 528, "Bright green means done", 40, C.coral, "middle")}</g>
      </>,
    );
  }

  // ---------- cadran : tendre entre 3 et 5 minutes, gris et malodorant au-delà ----------
  const p = interpolate(local, [12, 120], [0, 1], { ...clamp, easing: Easing.linear });
  const minutes = p * 16;
  const colour = minutes < 4 ? mix(LEAF, "#A5D77F", minutes / 4) : mix("#A5D77F", MUSH, (minutes - 4) / 12);
  const TX = 540;
  const TY = 300;
  const pos = (m: number, r: number) => {
    const a = (m / 16) * 2 * Math.PI - Math.PI / 2;
    return { x: TX + Math.cos(a) * r, y: TY + Math.sin(a) * r };
  };
  const arc = (m0: number, m1: number, color: string) => {
    const a = pos(m0, 84);
    const b = pos(m1, 84);
    return <path d={`M${a.x} ${a.y} A84 84 0 ${m1 - m0 > 8 ? 1 : 0} 1 ${b.x} ${b.y}`} stroke={color} strokeWidth={16} fill="none" strokeLinecap="round" />;
  };
  const needle = pos(minutes, 70);
  const smell = interpolate(minutes, [11, 15], [0, 1], clamp);
  return svg(
    <>
      {label(400, 64, "Minutes change the cabbage", 46, C.ink, "middle")}
      {/* tas de chou */}
      <g>
        <path d="M70 410 Q70 260 200 250 Q330 260 330 410 Z" fill={colour} stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
        <path d="M120 400 Q130 320 200 300 Q270 320 280 400" fill="none" stroke={C.ink} strokeWidth={5} opacity={0.35} strokeLinecap="round" />
        <path d="M168 404 Q176 350 200 336 Q224 350 232 404" fill="none" stroke={C.ink} strokeWidth={5} opacity={0.35} strokeLinecap="round" />
      </g>
      {/* odeur */}
      <g opacity={smell}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${130 + i * 70} ${230 - Math.sin(local / 6 + i) * 4} q-14 -18 0 -34 t0 -34`} stroke={C.coral} strokeWidth={6} fill="none" strokeLinecap="round" />
        ))}
      </g>
      {/* cadran : un tour = seize minutes */}
      <circle cx={TX} cy={TY} r={112} fill={C.white} stroke={C.ink} strokeWidth={9} />
      {arc(3, 5, C.teal)}
      {arc(15, 15.9, C.coral)}
      {Array.from({ length: 16 }, (_, i) => {
        const a = pos(i, 94);
        const b = pos(i, 104);
        return <path key={i} d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />;
      })}
      <path d={`M${TX} ${TY} L${needle.x} ${needle.y}`} stroke={C.coral} strokeWidth={9} strokeLinecap="round" />
      <circle cx={TX} cy={TY} r={10} fill={C.ink} />
      <path d={`M${TX - 16} ${TY - 126} h32`} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
      <g opacity={interpolate(minutes, [4, 5.2], [0, 1], clamp)}>{label(200, 506, "3–5 min: tender", 40, C.teal, "middle")}</g>
      <g opacity={interpolate(minutes, [12, 14.5], [0, 1], clamp)}>{label(580, 506, "15+ min: mushy", 40, C.coral, "middle")}</g>
    </>,
  );
};
