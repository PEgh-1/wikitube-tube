// Schéma animé : la dalle d'un écran d'ordinateur et ce qui l'abîme (aucun texte dans le SVG, les légendes sont portées par les encarts).
// Modes : "layers" (coupe agrandie : le rétroéclairage, la dalle, puis le fin revêtement antireflet qui se dépose),
// "press" (un doigt appuie : la surface s'enfonce, une marque s'étend dans la dalle),
// "wear" (un tampon rêche passe : il laisse des entailles dans le revêtement),
// "drip" (profil : une goutte descend le long de la dalle, se glisse dans le cadre du bas et atteint la carte électronique).
import React from "react";
import { interpolate, Easing } from "remotion";
import { C } from "../../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.inOut(Easing.cubic);
const frac = (x: number) => ((x % 1) + 1) % 1;
const PANEL = "#2C3D57";
const LIGHT = "#FFE9A8";
const SHELL = "#D9DEE3";
const WATER = "#7CC4E8";
const SKIN = "#F2C6A0";
const L = 130; // bord gauche de la coupe agrandie
const R = 670;
const TOP = 330; // dessus de la dalle (sous le revêtement)
const MID = 386; // limite dalle / rétroéclairage
const BOT = 440;
const COAT = 18; // épaisseur du revêtement

/** Petit écran vu de face, en haut du cadre, avec la loupe qui renvoie à la coupe agrandie. */
const MiniMonitor: React.FC = () => (
  <g>
    <rect x={290} y={40} width={220} height={132} rx={10} fill={PANEL} stroke={C.ink} strokeWidth={8} />
    <path d="M400 176 V200 M350 204 H450" stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
    <circle cx={400} cy={106} r={30} fill="none" stroke={C.coral} strokeWidth={7} />
    <path d="M378 128 L170 262 M422 128 L630 262" stroke={C.coral} strokeWidth={5} strokeLinecap="round" strokeDasharray="4 14" />
  </g>
);

/** Coupe agrandie : rétroéclairage (k0), dalle (k1). Le revêtement est dessiné par chaque mode. */
const Block: React.FC<{ k0?: number; k1?: number }> = ({ k0 = 1, k1 = 1 }) => (
  <g>
    <g opacity={k0}>
      <rect x={L} y={MID} width={R - L} height={BOT - MID} fill={LIGHT} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <circle key={i} cx={168 + i * 66} cy={(MID + BOT) / 2} r={5} fill={C.sun} stroke={C.ink} strokeWidth={3} />
      ))}
    </g>
    <g opacity={k1}>
      <rect x={L} y={TOP} width={R - L} height={MID - TOP} fill={PANEL} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    </g>
  </g>
);

export const MonitorScreen: React.FC<{ mode: string; local: number; width?: number }> = ({ mode, local, width = 800 }) => {
  const svg = (children: React.ReactNode) => (
    <svg width={width} height={(width * 560) / 800} viewBox="0 0 800 560" style={{ display: "block" }}>
      {children}
    </svg>
  );
  /** Revêtement antireflet à plat, sur la largeur `k` (0 à 1). */
  const coat = (k = 1) =>
    k > 0.01 ? <rect x={L + 4} y={TOP - COAT - 2} width={(R - L - 8) * k} height={COAT} rx={6} fill={C.teal} stroke={C.ink} strokeWidth={4} /> : null;

  // ---------- un doigt appuie : la surface s'enfonce, la marque s'étend ----------
  if (mode === "press") {
    const X = 548;
    const show = interpolate(local, [4, 14], [0, 1], clamp);
    const down = interpolate(local, [8, 34], [0, 1], { ...clamp, easing: ease });
    const dip = interpolate(local, [34, 56], [0, 14], { ...clamp, easing: ease });
    const mark = interpolate(local, [44, 84], [0, 1], { ...clamp, easing: ease });
    const tip = 284 + (TOP - COAT - 4 - 284) * down + dip;
    const y = TOP - COAT / 2 - 2;
    const line = `M${L + 10} ${y} H${X - 96} Q${X} ${y + dip * 2} ${X + 96} ${y} H${R - 10}`;
    return svg(
      <>
        <MiniMonitor />
        <Block />
        {/* marque dans la dalle, sous le doigt */}
        <ellipse cx={X} cy={TOP + 30} rx={12 + 84 * mark} ry={5 + 17 * mark} fill={C.coral} opacity={0.9 * mark} />
        {[0, 1].map((i) => {
          const k = frac(local / 44 + i / 2);
          return <ellipse key={i} cx={X} cy={TOP + 30} rx={30 + 110 * k} ry={8 + 14 * k} fill="none" stroke={C.white} strokeWidth={4} opacity={mark * (1 - k)} />;
        })}
        {/* revêtement qui plie sous le doigt */}
        <path d={line} stroke={C.ink} strokeWidth={COAT + 8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={line} stroke={C.teal} strokeWidth={COAT} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* doigt */}
        <g opacity={show}>
          <rect x={X - 32} y={tip - 112} width={64} height={112} rx={32} fill={SKIN} stroke={C.ink} strokeWidth={8} />
          <path d={`M${X - 16} ${tip - 14} Q${X} ${tip - 2} ${X + 16} ${tip - 14}`} stroke={C.ink} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
        </g>
      </>,
    );
  }

  // ---------- un tampon rêche passe : il laisse des entailles dans le revêtement ----------
  if (mode === "wear") {
    const W = 150;
    const px = interpolate(local, [6, 100], [L - W - 10, R + 20], { ...clamp, easing: ease });
    const yb = TOP - COAT - 2; // dessus du revêtement
    const nicks = [185, 262, 331, 404, 470, 548, 615];
    const teeth = Array.from({ length: 8 }, () => `l${W / 16} 9 l${W / 16} -9`).join(" ");
    return svg(
      <>
        <MiniMonitor />
        <Block />
        {coat(1)}
        {/* entailles : visibles une fois le tampon passé */}
        {nicks.map((x, i) => {
          const k = interpolate(px, [x - 30, x + 6], [0, 1], clamp);
          return k > 0.02 ? (
            <path key={i} d={`M${x - 11} ${yb - 2} l11 ${(COAT - 2) * k + 2} l11 ${-(COAT - 2) * k - 2} Z`} fill={C.paper} stroke={C.coral} strokeWidth={4} strokeLinejoin="round" opacity={k} />
          ) : null;
        })}
        {/* tampon rêche, bord inférieur en dents de scie */}
        <g opacity={interpolate(local, [2, 8, 98, 108], [0, 1, 1, 0], clamp)}>
          <path d={`M${px} ${yb - 4} ${teeth} V${yb - 62} H${px} Z`} fill={C.white} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M${px + 22} ${yb - 44} H${px + W - 22} M${px + 22} ${yb - 28} H${px + W - 22}`} stroke={C.muted} strokeWidth={4} strokeLinecap="round" strokeDasharray="10 10" />
        </g>
      </>,
    );
  }

  // ---------- profil : la goutte descend la dalle et se glisse dans le cadre du bas ----------
  if (mode === "drip") {
    const fall = interpolate(local, [10, 66], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
    const slot = interpolate(local, [66, 84], [0, 1], clamp);
    const run = interpolate(local, [84, 104], [0, 1], { ...clamp, easing: ease });
    const zap = interpolate(local, [102, 110], [0, 1], clamp);
    const FX = 356; // la goutte longe la face avant de la dalle
    const dx = FX + (440 - FX) * run;
    const dy = 112 + (400 - 112) * fall + (458 - 400) * slot;
    const blink = zap * (0.55 + 0.45 * Math.sin(local / 2.2));
    return svg(
      <g transform="translate(-30 0)">
        {/* dos de l'écran et pied */}
        <rect x={420} y={84} width={56} height={356} rx={12} fill={SHELL} stroke={C.ink} strokeWidth={8} />
        <rect x={436} y={486} width={34} height={40} fill={SHELL} stroke={C.ink} strokeWidth={8} />
        <path d="M366 530 H548" stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
        {/* cadre du bas : une lèvre devant la dalle, un fond creux */}
        <path d="M322 400 H346 V430 H520 V486 H322 Z" fill={SHELL} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
        {/* fente entre la lèvre et la dalle, puis conduit sous la dalle */}
        <path d="M358 438 V458 H452" stroke={C.paper} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* carte électronique */}
        <rect x={446} y={448} width={62} height={20} rx={4} fill={C.teal} stroke={C.ink} strokeWidth={5} />
        <rect x={446} y={448} width={62} height={20} rx={4} fill={C.coral} opacity={blink} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={462 + i * 15} cy={458} r={3} fill={C.ink} />
        ))}
        {/* dalle de profil, avec son revêtement côté face */}
        <rect x={376} y={60} width={44} height={380} rx={6} fill={PANEL} stroke={C.ink} strokeWidth={8} />
        <rect x={368} y={66} width={10} height={368} rx={4} fill={C.teal} stroke={C.ink} strokeWidth={3} />
        {/* gouttelettes projetées vers la dalle */}
        {[0, 1, 2].map((i) => {
          const k = interpolate(local, [i * 3, 12 + i * 3], [0, 1], clamp);
          return <circle key={i} cx={236 + 110 * k} cy={92 + i * 16 + 8 * k} r={6} fill={WATER} stroke={C.ink} strokeWidth={3} opacity={k < 1 ? 1 : 0} />;
        })}
        {/* traînée mouillée sur la face */}
        {fall > 0.02 && <path d={`M${FX + 4} 112 V${Math.min(dy, 400)}`} stroke={WATER} strokeWidth={6} strokeLinecap="round" opacity={0.7} />}
        {run > 0.02 && <path d={`M358 458 H${dx}`} stroke={WATER} strokeWidth={8} strokeLinecap="round" opacity={0.8} />}
        {/* la goutte */}
        {local >= 10 && <path d={`M${dx} ${dy - 20} q-15 24 0 33 q15 -9 0 -33 Z`} fill={WATER} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />}
        {/* court-circuit */}
        <g opacity={blink}>
          <path d="M578 404 l-22 34 h20 l-16 34" stroke={C.coral} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M540 470 l-16 14 M604 428 l18 -10" stroke={C.coral} strokeWidth={7} strokeLinecap="round" />
        </g>
      </g>,
    );
  }

  // ---------- "layers" (et mode inconnu) : les couches se déposent, le revêtement en dernier ----------
  const k0 = interpolate(local, [4, 22], [0, 1], clamp);
  const k1 = interpolate(local, [22, 44], [0, 1], clamp);
  const k2 = interpolate(local, [48, 82], [0, 1], { ...clamp, easing: ease });
  const sheen = interpolate(local, [86, 112], [0, 1], { ...clamp, easing: ease });
  return svg(
    <>
      <MiniMonitor />
      <Block k0={k0} k1={k1} />
      {coat(k2)}
      {/* reflet doux : le revêtement est en place */}
      <path d={`M${L + 40} ${TOP - COAT / 2 - 2} H${L + 40 + 320 * sheen}`} stroke={C.white} strokeWidth={4} strokeLinecap="round" opacity={0.85 * sheen} />
      {/* la lumière du jour arrive sur le revêtement et s'y disperse */}
      {[250, 400, 550].map((x, i) => {
        const k = interpolate(local, [88 + i * 6, 108 + i * 6], [0, 1], clamp);
        return (
          <g key={x} opacity={k}>
            <path d={`M${x - 46} 232 L${x} ${TOP - COAT - 10}`} stroke={C.sun} strokeWidth={7} strokeLinecap="round" />
            <path d={`M${x + 8} ${TOP - COAT - 14} l16 -18 M${x + 14} ${TOP - COAT - 8} l26 -8 M${x} ${TOP - COAT - 18} l4 -24`} stroke={C.sun} strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      })}
    </>,
  );
};
