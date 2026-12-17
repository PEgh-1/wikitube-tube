// Schéma animé : le quinoa dans la casserole (vue en coupe).
// Modes : "rinse" (passoire fine : l'eau trouble s'éclaircit), "toast" (casserole sèche : les grains dorent et sautent),
// "ratio" (le niveau d'eau monte à deux fois la hauteur des grains), "simmer" (couvercle posé, l'eau est absorbée, les queues apparaissent),
// "rest" (hors du feu : la vapeur retombe sur les grains), "fluff" (la fourchette lève et sépare les grains).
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
const GRAIN = "#EFDDA8";
const GRAIN_EDGE = "#C9A95B";
const TOASTED = "#C98F3A";
const WATER_C = "#CFE9F2";
const CLOUDY = "#EDE6CF";
const STEEL = "#B9C4CF";

/** Mélange linéaire de deux couleurs #rrggbb. */
const mix = (a: string, b: string, t: number) => {
  const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  const k = Math.max(0, Math.min(1, t));
  const c = (i: number) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * k);
  return `rgb(${c(0)},${c(1)},${c(2)})`;
};

/** Pseudo-hasard stable (pas de Math.random : le rendu doit être identique à chaque image). */
const rnd = (i: number, s = 1) => frac(Math.sin(i * 12.9898 + s * 78.233) * 43758.5453);

/** Volutes de chaleur. */
const Heat: React.FC<{ x: number; y: number; local: number; opacity?: number; n?: number; gap?: number }> = ({ x, y, local, opacity = 1, n = 3, gap = 44 }) => (
  <g opacity={opacity}>
    {Array.from({ length: n }, (_, i) => {
      const k = Math.sin(local / 8 + i) * 5;
      return <path key={i} d={`M${x + i * gap} ${y} q${-12 + k} -16 0 -32 t0 -32`} stroke={C.coral} strokeWidth={6} fill="none" strokeLinecap="round" />;
    })}
  </g>
);

/** Un grain : petite ellipse, avec une « queue » blanche quand il est cuit. */
const Grain: React.FC<{ x: number; y: number; rot: number; s?: number; col?: string; tail?: number }> = ({ x, y, rot, s = 1, col = GRAIN, tail = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse cx={0} cy={0} rx={11 * s} ry={7 * s} fill={col} stroke={GRAIN_EDGE} strokeWidth={2.5} />
    {tail > 0 && <path d={`M${8 * s} ${-2 * s} q${9 * s * tail} ${-10 * s * tail} ${16 * s * tail} ${-3 * s * tail}`} stroke={C.white} strokeWidth={4} fill="none" strokeLinecap="round" opacity={tail} />}
  </g>
);

export const QuinoaPot: React.FC<{ mode: string; local: number; width?: number }> = ({ mode, local, width = 800 }) => {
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

  // Géométrie de la casserole en coupe (modes ratio, simmer, rest, fluff, toast).
  const L = 240;
  const R = 560;
  const TOP = 190;
  const BOT = 430;
  const pot = (flameOn: boolean) => (
    <>
      <path d={`M${L} ${TOP} V${BOT} H${R} V${TOP}`} fill="none" stroke={C.ink} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M${R} ${TOP + 30} H${R + 80}`} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
      <path d={`M${L - 10} ${BOT + 36} H${R + 10}`} stroke={flameOn ? C.coral : STEEL} strokeWidth={10} strokeLinecap="round" />
    </>
  );
  const lid = (y: number, glow = 0) => (
    <g transform={`translate(0 ${y})`}>
      <path d={`M${L - 16} ${TOP} Q${(L + R) / 2} ${TOP - 40} ${R + 16} ${TOP} Z`} fill={WATER_C} fillOpacity={0.55 + glow * 0.2} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <circle cx={(L + R) / 2} cy={TOP - 26} r={9} fill={C.ink} />
    </g>
  );
  /** Grains en tas au fond, sur `rows` rangées, chacun avec son léger décalage. */
  const grains = (rows: number, opts: { col?: string; s?: number; tail?: number; spread?: number; lift?: (i: number) => number } = {}) => {
    const { col = GRAIN, s = 1, tail = 0, spread = 0, lift } = opts;
    const per = 14;
    const out: React.ReactNode[] = [];
    for (let r = 0; r < rows; r++) {
      for (let k = 0; k < per; k++) {
        const i = r * per + k;
        const x = L + 26 + (k + (r % 2) * 0.5) * ((R - L - 52) / per) + (rnd(i) - 0.5) * 6;
        const y = BOT - 14 - r * 18 * s - (lift ? lift(i) : 0) - spread * rnd(i, 3) * 12;
        out.push(<Grain key={i} x={x} y={y} rot={(rnd(i, 2) - 0.5) * 70} s={s} col={col} tail={tail} />);
      }
    }
    return out;
  };

  // ---------- passoire fine : l'eau trouble s'éclaircit ----------
  if (mode === "rinse") {
    const clear = interpolate(local, [14, 110], [0, 1], { ...clamp, easing: Easing.linear });
    const bowlWater = mix(CLOUDY, WATER_C, clear);
    const SX = 400;
    const SY = 210;
    return svg(
      <>
        {/* robinet et filet d'eau */}
        <path d="M120 70 H330 V104" fill="none" stroke={C.ink} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        {Array.from({ length: 6 }, (_, i) => {
          const k = frac(local / 26 + i / 6);
          return <path key={i} d={`M330 ${110 + k * 60} v18`} stroke={C.teal} strokeWidth={6} strokeLinecap="round" opacity={1 - k * 0.5} />;
        })}
        {/* passoire : demi-cuve, grillage en pointillés, poignée */}
        <path d={`M${SX - 140} ${SY} A140 90 0 0 0 ${SX + 140} ${SY} Z`} fill={C.white} stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
        <path d={`M${SX - 122} ${SY + 28} A122 66 0 0 0 ${SX + 122} ${SY + 28}`} stroke={STEEL} strokeWidth={5} strokeDasharray="3 9" fill="none" strokeLinecap="round" />
        <path d={`M${SX + 140} ${SY} H${SX + 250}`} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
        {Array.from({ length: 12 }, (_, i) => (
          <Grain key={i} x={SX - 110 + i * 20} y={SY - 8 + Math.sin(i * 1.7) * 6 + (i % 3) * 4} rot={(rnd(i, 2) - 0.5) * 80} />
        ))}
        {/* gouttes qui traversent le grillage */}
        {Array.from({ length: 7 }, (_, i) => {
          const k = frac(local / 30 + i / 7);
          return <circle key={i} cx={SX - 96 + i * 32} cy={SY + 84 + k * 80} r={5} fill={bowlWater} stroke={C.teal} strokeWidth={3} opacity={1 - k * 0.7} />;
        })}
        {/* bol de verre dessous */}
        <path d={`M${SX - 170} 360 V430 Q${SX - 170} 460 ${SX - 140} 460 H${SX + 140} Q${SX + 170} 460 ${SX + 170} 430 V360`} fill="none" stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
        <path d={`M${SX - 165} 384 H${SX + 165} V430 Q${SX + 165} 456 ${SX + 140} 456 H${SX - 140} Q${SX - 165} 456 ${SX - 165} 430 Z`} fill={bowlWater} />
        <g opacity={0.9 * (1 - clear)}>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={SX - 120 + i * 60} cy={394 + (i % 2) * 6} r={8} fill={C.white} />
          ))}
        </g>
        {label(400, 524, "The bitter coating washes away", 38, C.teal, "middle")}
      </>,
    );
  }

  // ---------- casserole sèche : les grains dorent et sautent ----------
  if (mode === "toast") {
    const t = interpolate(local, [14, 112], [0, 1], { ...clamp, easing: Easing.linear });
    const col = mix(GRAIN, TOASTED, t);
    const stir = Math.sin(local / 7) * 70;
    return svg(
      <>
        {pot(true)}
        {grains(2, { col })}
        {/* grains qui sautent */}
        {[0, 1, 2, 3].map((i) => {
          const k = frac(local / 22 + i / 4);
          const x = L + 80 + i * 70;
          const y = BOT - 44 - Math.sin(k * Math.PI) * 60;
          return <Grain key={i} x={x} y={y} rot={k * 360} col={col} />;
        })}
        {/* cuillère en bois */}
        <g transform={`translate(${400 + stir} ${BOT - 40}) rotate(-24)`}>
          <path d="M0 0 L0 -190" stroke="#B98A52" strokeWidth={13} strokeLinecap="round" />
          <ellipse cx={0} cy={6} rx={24} ry={14} fill="#B98A52" stroke={C.ink} strokeWidth={4} />
        </g>
        <Heat x={L + 40} y={BOT + 120} local={local} opacity={0.5 + 0.5 * t} n={5} gap={60} />
        <g opacity={interpolate(t, [0.4, 0.8], [0, 1], clamp)}>{label(400, 132, "Dry pot, nutty smell", 40, C.coral, "middle")}</g>
      </>,
    );
  }

  // ---------- rapport : l'eau monte à deux fois la hauteur des grains ----------
  if (mode === "ratio") {
    const GH = 54;
    const rise = interpolate(local, [20, 80], [0, 1], { ...clamp, easing: ease });
    const wh = GH * 2 * rise;
    const top = BOT - GH - wh;
    const show = interpolate(local, [78, 96], [0, 1], clamp);
    return svg(
      <>
        <rect x={L + 5} y={top} width={R - L - 10} height={wh} fill={WATER_C} />
        {rise > 0.02 && <path d={`M${L + 5} ${top} q27 ${-8 + Math.sin(local / 5) * 4} 54 0 t54 0 t54 0 t54 0 t54 0 t49 0`} stroke={C.teal} strokeWidth={5} fill="none" strokeLinecap="round" />}
        {grains(3, { s: 0.9 })}
        {pot(false)}
        {/* repères : 1 pour les grains, 2 pour l'eau */}
        <g opacity={show}>
          <path d={`M${L - 30} ${BOT} V${BOT - GH} M${L - 44} ${BOT} H${L - 16} M${L - 44} ${BOT - GH} H${L - 16}`} stroke={C.coral} strokeWidth={6} strokeLinecap="round" fill="none" />
          <path d={`M${L - 30} ${BOT - GH - 6} V${BOT - GH - GH * 2} M${L - 44} ${BOT - GH - 6} H${L - 16} M${L - 44} ${BOT - GH - GH * 2} H${L - 16}`} stroke={C.teal} strokeWidth={6} strokeLinecap="round" fill="none" />
          {label(L - 62, BOT - GH / 2 + 14, "1", 44, C.coral, "end")}
          {label(L - 62, BOT - GH - GH + 14, "2", 44, C.teal, "end")}
        </g>
        <g opacity={show}>{label(400, 528, "1 cup quinoa : 2 cups water", 40, C.ink, "middle")}</g>
      </>,
    );
  }

  // ---------- mijotage : couvercle posé, l'eau est absorbée, les queues apparaissent ----------
  if (mode === "simmer") {
    const p = interpolate(local, [14, 112], [0, 1], { ...clamp, easing: Easing.linear });
    const GH = 54;
    const wh = GH * 2 * (1 - interpolate(p, [0, 0.85], [0, 1], clamp));
    const top = BOT - GH - wh;
    const swell = 1 + 0.35 * interpolate(p, [0, 0.85], [0, 1], clamp);
    const tail = interpolate(p, [0.8, 1], [0, 1], clamp);
    return svg(
      <>
        <rect x={L + 5} y={top} width={R - L - 10} height={Math.max(0, wh)} fill={WATER_C} />
        {grains(3, { s: 0.9 * swell, tail })}
        {pot(true)}
        {lid(0, 1)}
        {/* la vapeur reste sous le couvercle */}
        {[0, 1, 2, 3].map((i) => {
          const k = frac(local / 40 + i / 4);
          return <circle key={i} cx={L + 70 + i * 70} cy={TOP + 6 + k * 50} r={6} fill="none" stroke={C.white} strokeWidth={4} opacity={1 - k * 0.8} />;
        })}
        <Heat x={L + 40} y={BOT + 130} local={local} opacity={0.45} n={3} gap={110} />
        <g opacity={interpolate(p, [0.6, 0.9], [0, 1], clamp)}>{label(400, 112, "Low heat, lid on, steam stays in", 38, C.teal, "middle")}</g>
      </>,
    );
  }

  // ---------- repos : hors du feu, la vapeur retombe sur les grains ----------
  if (mode === "rest") {
    const p = interpolate(local, [10, 118], [0, 1], { ...clamp, easing: Easing.linear });
    const GH = 54;
    return svg(
      <>
        {grains(3, { s: 0.9 * 1.35, tail: 1 })}
        {pot(false)}
        {lid(0, 0)}
        {/* gouttes de condensation qui retombent sur les grains */}
        {[0, 1, 2, 3, 4].map((i) => {
          const k = frac(local / 36 + i / 5);
          return <circle key={i} cx={L + 56 + i * 62} cy={TOP + 8 + k * (BOT - GH - 64 - TOP)} r={6} fill={WATER_C} stroke={C.teal} strokeWidth={3} opacity={interpolate(k, [0, 0.1, 0.9, 1], [0, 1, 1, 0], clamp)} />;
        })}
        {/* minuteur à droite, hors du trajet des gouttes */}
        <g>
          <circle cx={680} cy={300} r={62} fill={C.white} stroke={C.ink} strokeWidth={8} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * 2 * Math.PI - Math.PI / 2;
            return <path key={i} d={`M${680 + Math.cos(a) * 48} ${300 + Math.sin(a) * 48} L${680 + Math.cos(a) * 56} ${300 + Math.sin(a) * 56}`} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />;
          })}
          <path d={`M680 300 L${680 + Math.cos(p * 1.2 * Math.PI - Math.PI / 2) * 40} ${300 + Math.sin(p * 1.2 * Math.PI - Math.PI / 2) * 40}`} stroke={C.coral} strokeWidth={7} strokeLinecap="round" />
          <circle cx={680} cy={300} r={7} fill={C.ink} />
        </g>
        <g opacity={interpolate(p, [0.3, 0.55], [0, 1], clamp)}>{label(400, 528, "Off the heat, lid still on", 40, C.coral, "middle")}</g>
      </>,
    );
  }

  // ---------- fourchette : lever et séparer les grains ----------
  const p = interpolate(local, [14, 100], [0, 1], { ...clamp, easing: Easing.linear });
  const sway = Math.sin(p * Math.PI * 4);
  const fx = 400 + sway * 70;
  const fy = BOT - 70 - Math.abs(Math.sin(p * Math.PI * 4)) * 70;
  return svg(
    <>
      {grains(3, { s: 1.15, tail: 1, spread: interpolate(p, [0, 1], [0, 1.4], clamp), lift: (i) => rnd(i, 5) * 16 * interpolate(p, [0, 1], [0, 1], clamp) })}
      {pot(false)}
      {/* fourchette */}
      <g transform={`translate(${fx} ${fy}) rotate(${sway * 8})`}>
        <path d="M-22 0 V50 M0 0 V50 M22 0 V50" stroke={C.ink} strokeWidth={7} strokeLinecap="round" />
        <path d="M-26 0 H26 M0 0 V-190" stroke={C.ink} strokeWidth={11} strokeLinecap="round" />
      </g>
      <g opacity={interpolate(p, [0.2, 0.5], [0, 1], clamp)}>{label(400, 528, "Lift with a fork, don't mash", 40, C.teal, "middle")}</g>
    </>,
  );
};
