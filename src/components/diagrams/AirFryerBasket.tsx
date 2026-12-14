// Schéma animé : le panier de l'air fryer, vu en coupe.
// Modes : "even" (morceaux inégaux : le petit brûle, le gros reste cru ; morceaux égaux : tout dore ensemble),
// "dry" (morceau mouillé : l'eau part en vapeur et il reste mou ; morceau sec et huilé : il dore),
// "air" (une seule couche : l'air chaud circule autour de chaque morceau et le dore),
// "crowd" (panier plein : l'air rebondit sur le tas, la vapeur reste piégée, le tas reste pâle),
// "shake" (le panier est secoué à mi-cuisson : les morceaux se retournent, la face pâle passe dessous et dore à son tour).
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
const PALE = "#F6C78F";
const GOLD = "#D9A441";
const BROWN = "#9A5A24";
const BURNT = "#4A2A12";
const SOFT = "#E9D3B0";
const DROP = "#7CC4E0";
const STEAM = "#8FA3B8";

/** Mélange linéaire de deux couleurs #rrggbb. */
const mix = (a: string, b: string, t: number) => {
  const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  const k = Math.max(0, Math.min(1, t));
  const c = (i: number) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * k);
  return `rgb(${c(0)},${c(1)},${c(2)})`;
};
/** Du pâle au doré puis au brun, selon t de 0 à 1. */
const crisp = (t: number) => (t < 0.6 ? mix(PALE, GOLD, t / 0.6) : mix(GOLD, BROWN, (t - 0.6) / 0.4));

/** Un morceau (cube) : coin arrondi, contour encre. */
const Cube: React.FC<{ x: number; y: number; s: number; fill: string }> = ({ x, y, s, fill }) => (
  <rect x={x - s / 2} y={y - s / 2} width={s} height={s} rx={9} fill={fill} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
);

/** Le ventilateur de l'air fryer, en haut du schéma. */
const Fan: React.FC<{ x: number; y: number; local: number }> = ({ x, y, local }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={34} fill={C.white} stroke={C.ink} strokeWidth={7} />
    {[0, 120, 240].map((a) => (
      <ellipse key={a} cx={0} cy={-16} rx={8} ry={15} fill={C.coral} transform={`rotate(${a + local * 14})`} />
    ))}
    <circle r={5} fill={C.ink} />
  </g>
);

/** Panier en coupe : parois et fond perforé. */
const Basket: React.FC = () => (
  <g>
    <path d="M190 200 V432 H610 V200" fill="none" stroke={C.ink} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
    <path d="M205 432 H595" stroke={C.ink} strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" />
  </g>
);

/** Trait d'air chaud : tirets qui défilent le long d'un tracé. */
const Air: React.FC<{ d: string; local: number; opacity?: number }> = ({ d, local, opacity = 1 }) => (
  <path d={d} stroke={C.coral} strokeWidth={6} fill="none" strokeLinecap="round" strokeDasharray="14 12" strokeDashoffset={-local * 2.4} opacity={opacity} />
);

/** Volute de vapeur qui monte. */
const Steam: React.FC<{ x: number; y: number; local: number; opacity?: number }> = ({ x, y, local, opacity = 1 }) => {
  const k = Math.sin(local / 7 + x) * 5;
  return <path d={`M${x} ${y} q${-12 + k} -14 0 -28 t0 -28`} stroke={STEAM} strokeWidth={6} fill="none" strokeLinecap="round" opacity={opacity} />;
};

export const AirFryerBasket: React.FC<{ mode: string; local: number; width?: number }> = ({ mode, local, width = 800 }) => {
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
  const t = interpolate(local, [14, 110], [0, 1], { ...clamp, easing: Easing.linear });

  // ---------- morceaux inégaux ou égaux : tout doit finir en même temps ----------
  if (mode === "even") {
    const FLOOR = 400;
    const small = mix(PALE, BURNT, interpolate(t, [0, 0.8], [0, 1], clamp));
    const mid = crisp(t * 0.9);
    const bigOut = crisp(t * 0.85);
    const cube = (x: number, s: number, fill: string, core?: string) => (
      <g>
        <Cube x={x} y={FLOOR - s / 2} s={s} fill={fill} />
        {core ? <rect x={x - s * 0.22} y={FLOOR - s / 2 - s * 0.22} width={s * 0.44} height={s * 0.44} rx={5} fill={core} /> : null}
      </g>
    );
    return svg(
      <>
        {label(400, 64, "Same heat, same minutes", 46, C.ink, "middle")}
        <path d="M60 408 H370" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
        <path d="M430 408 H740" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
        {cube(110, 36, small)}
        {cube(190, 64, mid)}
        {cube(290, 112, bigOut, mix("#F2B98A", "#F4C38A", 0.5))}
        {cube(480, 70, crisp(t * 0.9))}
        {cube(580, 70, crisp(t * 0.9))}
        {cube(680, 70, crisp(t * 0.9))}
        <path d="M400 150 V470" stroke={C.muted} strokeWidth={4} strokeDasharray="10 12" strokeLinecap="round" />
        <g opacity={interpolate(t, [0.55, 0.85], [0, 1], clamp)}>
          {label(215, 468, "Burnt or raw", 40, C.coral, "middle")}
          {label(585, 468, "Done together", 40, C.teal, "middle")}
        </g>
      </>,
    );
  }

  // ---------- mouillé contre sec : la vapeur contre le brunissement ----------
  if (mode === "dry") {
    const FLOOR = 380;
    const wet = mix(PALE, SOFT, t);
    const dry = crisp(t);
    const sheen = interpolate(local, [6, 30], [0, 1], clamp);
    return svg(
      <>
        {label(400, 64, "Water steams, oil browns", 46, C.ink, "middle")}
        <path d="M70 392 H370" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
        <path d="M430 392 H730" stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
        {/* morceau mouillé : gouttes qui deviennent vapeur */}
        <Cube x={220} y={FLOOR - 40} s={96} fill={wet} />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${180 + i * 26} ${FLOOR - 92} q-7 -12 0 -22 q7 10 0 22 Z`} fill={DROP} opacity={1 - interpolate(t, [0.1 + i * 0.1, 0.4 + i * 0.1], [0, 1], clamp)} />
        ))}
        {[190, 220, 250].map((x, i) => (
          <Steam key={x} x={x} y={FLOOR - 100} local={local + i * 9} opacity={interpolate(t, [0.2, 0.5], [0, 1], clamp)} />
        ))}
        {/* morceau sec et huilé */}
        <Cube x={580} y={FLOOR - 40} s={96} fill={dry} />
        <path d={`M${536} ${FLOOR - 78} q44 -14 88 0`} stroke={C.white} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.75 * sheen * (1 - t * 0.5)} />
        <g opacity={interpolate(t, [0.6, 0.9], [0, 1], clamp)}>
          {label(220, 464, "Wet: soft and pale", 40, C.coral, "middle")}
          {label(580, 464, "Dry: golden and crisp", 40, C.teal, "middle")}
        </g>
      </>,
    );
  }

  // ---------- panier plein : l'air rebondit, la vapeur reste piégée ----------
  if (mode === "crowd") {
    const FLOOR = 424;
    const S = 64;
    const col = mix(PALE, SOFT, t * 0.8);
    const rows = [
      { n: 6, x0: 250, y: FLOOR - S / 2 },
      { n: 5, x0: 282, y: FLOOR - S / 2 - S },
      { n: 4, x0: 314, y: FLOOR - S / 2 - 2 * S },
    ];
    const topY = FLOOR - 3 * S;
    return svg(
      <>
        {label(400, 64, "A pile blocks the air", 46, C.ink, "middle")}
        <Fan x={400} y={134} local={local} />
        <Basket />
        {rows.map((r, ri) => Array.from({ length: r.n }, (_, i) => <Cube key={`${ri}-${i}`} x={r.x0 + i * S} y={r.y} s={S} fill={col} />))}
        {/* l'air arrive, puis rebondit sur le tas */}
        <Air d={`M370 180 V${topY - 18} q0 -22 -34 -34`} local={local} />
        <Air d={`M400 180 V${topY - 22}`} local={local} />
        <Air d={`M430 180 V${topY - 18} q0 -22 34 -34`} local={local} />
        {/* vapeur piégée de chaque côté */}
        {[245, 290, 510, 555].map((x, i) => (
          <Steam key={x} x={x} y={topY + 6} local={local + i * 11} opacity={interpolate(t, [0.1, 0.4], [0, 1], clamp)} />
        ))}
        <g opacity={interpolate(t, [0.55, 0.85], [0, 1], clamp)}>{label(400, 520, "Steamed, pale and soft", 40, C.coral, "middle")}</g>
      </>,
    );
  }

  // ---------- secouer à mi-cuisson : la face pâle passe dessous ----------
  if (mode === "shake") {
    const shakeOn = interpolate(local, [58, 66, 82, 90], [0, 1, 1, 0], clamp);
    const jig = Math.sin(local * 1.6) * 7 * shakeOn;
    const flip = interpolate(local, [60, 86], [0, 180], { ...clamp, easing: ease });
    const hop = Math.sin(interpolate(local, [60, 86], [0, Math.PI], clamp)) * 34;
    const bottomA = crisp(interpolate(local, [10, 56], [0, 0.75], clamp));
    const bottomB = crisp(interpolate(local, [90, 130], [0, 0.75], clamp));
    const S = 64;
    const FLOOR = 424;
    const xs = [244, 348, 452, 556];
    return svg(
      <>
        {label(400, 64, "Every side gets a turn", 46, C.ink, "middle")}
        <Fan x={400} y={134} local={local} />
        <g transform={`translate(${jig} 0)`}>
          <Basket />
          {xs.map((x, i) => (
            <g key={x} transform={`translate(${x} ${FLOOR - S / 2 - hop * (0.7 + 0.15 * (i % 2))}) rotate(${flip})`}>
              <rect x={-S / 2} y={-S / 2} width={S} height={S / 2} rx={9} fill={bottomB} />
              <rect x={-S / 2} y={0} width={S} height={S / 2} rx={9} fill={bottomA} />
              <rect x={-S / 2} y={-S / 2} width={S} height={S} rx={9} fill="none" stroke={C.ink} strokeWidth={6} />
              <path d={`M${-S / 2} 0 H${S / 2}`} stroke={C.ink} strokeWidth={3} opacity={0.35} />
            </g>
          ))}
        </g>
        <Air d="M300 190 Q400 250 500 190" local={local} opacity={0.9} />
        <g opacity={interpolate(local, [96, 118], [0, 1], clamp)}>{label(400, 520, "Both sides golden", 40, C.teal, "middle")}</g>
      </>,
    );
  }

  // ---------- une seule couche : l'air chaud passe autour de chaque morceau ----------
  const FLOOR = 424;
  const S = 64;
  const xs = [244, 348, 452, 556];
  const col = crisp(t * 0.85);
  return svg(
    <>
      {label(400, 64, "Hot air reaches every side", 46, C.ink, "middle")}
      <Fan x={400} y={134} local={local} />
      <Basket />
      {xs.map((x) => (
        <Cube key={x} x={x} y={FLOOR - S / 2} s={S} fill={col} />
      ))}
      {/* l'air descend dans les écarts et passe par-dessus chaque morceau */}
      {[296, 400, 504].map((x) => (
        <Air key={x} d={`M${x} 190 V${FLOOR - 6}`} local={local} />
      ))}
      {xs.map((x) => (
        <Air key={`a${x}`} d={`M${x - 44} ${FLOOR - S - 18} Q${x} ${FLOOR - S - 52} ${x + 44} ${FLOOR - S - 18}`} local={local} opacity={0.9} />
      ))}
      <g opacity={interpolate(t, [0.55, 0.85], [0, 1], clamp)}>{label(400, 520, "Golden on all sides", 40, C.teal, "middle")}</g>
    </>,
  );
};
