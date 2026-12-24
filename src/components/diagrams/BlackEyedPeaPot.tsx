// Schéma animé : les pois à œil noir, du tri à la casserole.
// Modes : "sort" (vue de dessus : les cailloux sortent du tas), "soak" (bol d'eau : les pois gonflent),
// "quick" (casserole couverte, hors du feu : le minuteur tourne), "simmer" (couvercle entrouvert, petites bulles, la vapeur sort),
// "season" (le sel tombe dans la casserole), "tender" (la cuillère lève des pois : l'un d'eux, ouvert, est crémeux).
// Une seule légende par mode, en haut (y = 90) : rien près des flammes, rien sur le trajet d'un objet animé ; elle reprend les mots dits.
import React from "react";
import { interpolate, Easing } from "remotion";
import { C } from "../../theme";
import { HAND } from "../brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.inOut(Easing.cubic);
const frac = (x: number) => ((x % 1) + 1) % 1;
/** Pseudo-hasard stable (pas de Math.random : le rendu doit être identique à chaque image). */
const rnd = (i: number, s = 1) => frac(Math.sin(i * 12.9898 + s * 78.233) * 43758.5453);

const PEA = "#EBD9AE";
const PEA_EDGE = "#B99A5E";
const EYE = "#2B2320";
const WATER_C = "#CFE9F2";
const BROTH = "#E9C77D";
const STEEL = "#B9C4CF";
const STONE = "#8E8A86";

/** Un pois à œil noir : ovale crème avec sa tache sombre. */
const Pea: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse rx={15} ry={11} fill={PEA} stroke={PEA_EDGE} strokeWidth={2.5} />
    <ellipse cx={2} cy={-4} rx={5.5} ry={3.5} fill={EYE} />
  </g>
);

// Géométrie de la casserole en coupe.
const L = 240;
const R = 560;
const TOP = 210;
const BOT = 420;

export const BlackEyedPeaPot: React.FC<{ mode: string; local: number; width?: number }> = ({ mode, local, width = 800 }) => {
  const title = (text: string, color: string = C.ink) => (
    <text x={400} y={90} fontFamily={HAND} fontWeight={700} fontSize={50} fill={color} textAnchor="middle">
      {text}
    </text>
  );
  const svg = (children: React.ReactNode) => (
    <svg width={width} height={(width * 560) / 800} viewBox="0 0 800 560" style={{ display: "block" }}>
      {children}
    </svg>
  );
  const pot = (
    <>
      <path d={`M${L} ${TOP} V${BOT} H${R} V${TOP}`} fill="none" stroke={C.ink} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M${R} ${TOP + 30} H${R + 90}`} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
    </>
  );
  /** Pois en tas au fond de la casserole. */
  const heap = (rows: number, s = 1) =>
    Array.from({ length: rows * 10 }, (_, i) => {
      const r = Math.floor(i / 10);
      const k = i % 10;
      return <Pea key={i} x={L + 30 + (k + (r % 2) * 0.4) * 28.4 + (rnd(i) - 0.5) * 5} y={BOT - 17 - r * 21} rot={(rnd(i, 2) - 0.5) * 70} s={s} />;
    });
  const clock = (cx: number, cy: number, turn: number) => (
    <g>
      <circle cx={cx} cy={cy} r={60} fill={C.white} stroke={C.ink} strokeWidth={8} />
      <path d={`M${cx} ${cy} L${cx + Math.cos(turn * 2 * Math.PI - Math.PI / 2) * 40} ${cy + Math.sin(turn * 2 * Math.PI - Math.PI / 2) * 40}`} stroke={C.coral} strokeWidth={7} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={7} fill={C.ink} />
    </g>
  );

  // ---------- tri, vue de dessus : les cailloux quittent le tas ----------
  if (mode === "sort") {
    const out = interpolate(local, [14, 70], [0, 1], { ...clamp, easing: ease });
    const stones = [
      [250, 270],
      [345, 350],
      [430, 240],
    ];
    return svg(
      <>
        <rect x={90} y={150} width={520} height={330} rx={26} fill={STEEL} fillOpacity={0.35} stroke={C.ink} strokeWidth={8} />
        {Array.from({ length: 48 }, (_, i) => {
          const c = i % 8;
          const r = Math.floor(i / 8);
          return <Pea key={i} x={140 + c * 60 + (r % 2) * 22 + (rnd(i) - 0.5) * 16} y={188 + r * 50 + (rnd(i, 3) - 0.5) * 14} rot={(rnd(i, 2) - 0.5) * 150} />;
        })}
        {/* les petits cailloux glissent hors de la plaque, vers la droite */}
        {stones.map(([x, y], i) => {
          const px = x + (690 - x) * out;
          const py = y + (250 + i * 70 - y) * out;
          return (
            <g key={i} transform={`translate(${px} ${py}) rotate(${i * 40 + out * 120})`}>
              <path d="M-18 4 L-10 -13 L9 -15 L19 0 L9 14 L-9 13 Z" fill={STONE} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
            </g>
          );
        })}
        {title("Sort out pebbles")}
      </>,
    );
  }

  // ---------- trempage : les pois gonflent dans l'eau ----------
  if (mode === "soak") {
    const p = interpolate(local, [14, 100], [0, 1], { ...clamp, easing: Easing.linear });
    return svg(
      <>
        <path d="M184 260 Q200 460 400 460 Q600 460 616 260 Z" fill={WATER_C} />
        {Array.from({ length: 24 }, (_, i) => {
          const r = Math.floor(i / 8);
          const k = i % 8;
          return <Pea key={i} x={274 + k * 36 + (r % 2) * 10 + (rnd(i) - 0.5) * 8} y={432 - r * 30} rot={(rnd(i, 2) - 0.5) * 90} s={0.85 + 0.4 * p} />;
        })}
        <path d="M170 220 Q180 470 400 470 Q620 470 630 220" fill="none" stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
        <path d={`M184 260 q27 ${-8 + Math.sin(local / 6) * 4} 54 0 t54 0 t54 0 t54 0 t54 0 t54 0 t54 0 t54 0`} fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round" />
        {title("Soak them if you like", C.teal)}
      </>,
    );
  }

  // ---------- trempage rapide : couvert, hors du feu, le minuteur tourne ----------
  if (mode === "quick") {
    const p = interpolate(local, [10, 110], [0, 1], { ...clamp, easing: Easing.linear });
    return svg(
      <>
        <rect x={L + 5} y={TOP + 60} width={R - L - 10} height={BOT - TOP - 60} fill={WATER_C} />
        {heap(3)}
        {pot}
        <path d={`M${L - 16} ${TOP} Q400 ${TOP - 46} ${R + 16} ${TOP} Z`} fill={WATER_C} fillOpacity={0.6} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
        <circle cx={400} cy={TOP - 30} r={10} fill={C.ink} />
        {clock(706, 370, p)}
        {title("Rest for one hour", C.coral)}
      </>,
    );
  }

  // ---------- frémissement : couvercle entrouvert, petites bulles, la vapeur s'échappe ----------
  if (mode === "simmer") {
    const surface = TOP + 64;
    return svg(
      <>
        <rect x={L + 5} y={surface} width={R - L - 10} height={BOT - surface - 5} fill={BROTH} />
        {heap(3)}
        {Array.from({ length: 7 }, (_, i) => {
          const k = frac(local / 36 + i / 7);
          return <circle key={i} cx={L + 40 + i * 40} cy={surface + 62 - k * 62} r={4 + k * 3} fill="none" stroke={C.white} strokeWidth={3} />;
        })}
        {pot}
        {/* couvercle posé de travers : ouvert à droite */}
        <g transform={`rotate(-10 ${L - 16} ${TOP})`}>
          <path d={`M${L - 16} ${TOP} Q400 ${TOP - 46} ${R + 16} ${TOP} Z`} fill={C.white} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
          <circle cx={400} cy={TOP - 30} r={10} fill={C.ink} />
        </g>
        {[0, 1, 2].map((i) => {
          const k = frac(local / 48 + i / 3);
          return <path key={i} d={`M${R + 48 + i * 18} ${TOP - 24 - k * 56} q-12 -14 0 -28`} fill="none" stroke={C.muted} strokeWidth={7} strokeLinecap="round" opacity={Math.sin(Math.PI * k)} />;
        })}
        {/* petite flamme douce sous la casserole */}
        {[330, 400, 470].map((x, i) => (
          <path key={x} d={`M${x} 482 q-10 -18 0 -34 q10 16 0 34 Z`} fill={C.coral} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" transform={`translate(0 ${Math.sin(local / 4 + i) * 2})`} />
        ))}
        {title("Simmer gently", C.teal)}
      </>,
    );
  }

  // ---------- sel : les grains tombent dans la casserole, vers la fin ----------
  if (mode === "season") {
    const surface = TOP + 90;
    return svg(
      <>
        <rect x={L + 5} y={surface} width={R - L - 10} height={BOT - surface - 5} fill={BROTH} />
        {heap(3)}
        {pot}
        {/* cuillère à café inclinée */}
        <g transform="translate(400 158) rotate(-18)">
          <path d="M22 0 H150" stroke={STEEL} strokeWidth={14} strokeLinecap="round" />
          <ellipse rx={36} ry={17} fill={STEEL} stroke={C.ink} strokeWidth={6} />
          <ellipse cy={-5} rx={24} ry={9} fill={C.white} />
        </g>
        {Array.from({ length: 10 }, (_, i) => {
          const k = frac(local / 30 + i / 10);
          return <rect key={i} x={364 + rnd(i) * 40} y={174 + k * (surface - 180)} width={8} height={8} rx={2} fill={C.white} stroke={C.ink} strokeWidth={2} />;
        })}
        {title("Salt near the end", C.coral)}
      </>,
    );
  }

  // ---------- tendre : la cuillère lève des pois, l'un d'eux est crémeux à cœur ----------
  if (mode === "tender") {
    const lift = interpolate(local, [8, 46], [0, 1], { ...clamp, easing: ease });
    const open = interpolate(local, [46, 68], [0, 1], clamp);
    const sx = 320;
    const sy = 360 - lift * 150;
    return svg(
      <>
        <rect x={L + 5} y={TOP + 80} width={R - L - 10} height={BOT - TOP - 85} fill={BROTH} />
        {heap(3)}
        {pot}
        {/* cuillère et ses pois */}
        <path d={`M${sx - 30} ${sy + 8} L${sx - 190} ${sy - 50}`} stroke="#B98A52" strokeWidth={15} strokeLinecap="round" />
        <path d={`M${sx - 48} ${sy} Q${sx} ${sy + 56} ${sx + 48} ${sy} Z`} fill="#B98A52" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
        {[-24, 2, 26].map((dx, i) => (
          <Pea key={i} x={sx + dx} y={sy - 6 - (i === 1 ? 8 : 0)} rot={i * 30 - 30} />
        ))}
        {/* loupe : un pois coupé, crémeux à l'intérieur */}
        <g opacity={open} transform="translate(660 190)">
          <circle r={82} fill={C.white} stroke={C.ink} strokeWidth={8} />
          <ellipse rx={56} ry={40} fill={PEA} stroke={PEA_EDGE} strokeWidth={6} />
          <ellipse rx={38} ry={25} fill="#F8EFD6" />
        </g>
        {title("Until tender", C.teal)}
      </>,
    );
  }

  // mode inconnu : la casserole seule
  return svg(
    <>
      {heap(3)}
      {pot}
    </>,
  );
};
