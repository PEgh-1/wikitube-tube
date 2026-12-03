// Schéma en gros plan : la tête d'un écouteur sans fil et sa petite grille de haut-parleur.
// Modes : "clog" (le cérumen se dépose sur la grille, les ondes sonores s'éteignent),
// "swab" (un coton-tige sec frotte la grille, le cérumen part, le son revient),
// "down" (grille tournée vers le bas : le cérumen décollé tombe au lieu de retomber dedans).
// Aucun texte dans le SVG : le titre et les légendes viennent du panneau.
import React from "react";
import { interpolate, Easing } from "remotion";
import { C } from "../../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.inOut(Easing.cubic);
const WAX = "#E0A63A";
const MESH = "#3A4A63";
// grains de cérumen : position sur la grille (repère local de l'écouteur, grille centrée en 0,-128)
const SPECKS: Array<[number, number, number]> = [
  [-52, -6, 13],
  [-28, 8, 11],
  [-6, -8, 14],
  [18, 6, 12],
  [42, -5, 13],
  [60, 7, 9],
];

/** Écouteur vu de profil, grille en haut (repère local : centre du corps en 0,0). */
const Bud: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    {/* tige */}
    <rect x={38} y={10} width={46} height={186} rx={23} fill={C.white} stroke={C.ink} strokeWidth={8} />
    <rect x={49} y={182} width={24} height={10} rx={5} fill="#C9CED6" />
    {/* corps */}
    <path d="M-92 -100 Q-120 -20 -84 50 Q-40 112 40 96 Q112 76 110 -10 Q108 -76 82 -104 Z" fill={C.white} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    {/* embout où se trouve la grille */}
    <rect x={-96} y={-142} width={184} height={50} rx={22} fill={C.white} stroke={C.ink} strokeWidth={8} />
    {/* grille */}
    <rect x={-78} y={-142} width={148} height={22} rx={11} fill={MESH} stroke={C.ink} strokeWidth={6} />
    {[-56, -34, -12, 10, 32, 54].map((x) => (
      <circle key={x} cx={x} cy={-131} r={3.2} fill={C.white} opacity={0.55} />
    ))}
    {/* reflet */}
    <path d="M-70 -50 Q-84 -4 -62 34" stroke={C.mint} strokeWidth={10} strokeLinecap="round" fill="none" />
    {children}
  </g>
);

/** Ondes sonores qui sortent de la grille (vers le haut du repère local). `k` : 0 = muet, 1 = son plein. */
const Waves: React.FC<{ k: number; local: number }> = ({ k, local }) => (
  <g opacity={k}>
    {[0, 1, 2].map((i) => {
      const pulse = 0.75 + 0.25 * Math.sin(local / 6 - i * 1.1);
      const r = 46 + i * 34;
      return <path key={i} d={`M${-r} ${-160 - i * 6} Q0 ${-160 - r * 0.9} ${r} ${-160 - i * 6}`} stroke={C.teal} strokeWidth={9} strokeLinecap="round" fill="none" opacity={pulse * (1 - i * 0.18)} />;
    })}
  </g>
);

export const EarbudClean: React.FC<{ mode: string; local: number; width?: number }> = ({ mode, local, width = 800 }) => {
  const swab = mode === "swab";
  const down = mode === "down";

  // quantité de cérumen sur la grille (0 → 1) et niveau du son
  let wax = 1;
  let sound = 0;
  let rot = 0;
  let sweep = 0; // avancée du coton-tige (0 → 1)
  let fall = 0; // chute des grains (mode down)
  if (down) {
    rot = interpolate(local, [10, 50], [0, 180], { ...clamp, easing: ease });
    fall = interpolate(local, [60, 125], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
    wax = 1;
    sound = 0;
  } else if (swab) {
    sweep = interpolate(local, [20, 95], [0, 1], { ...clamp, easing: ease });
    wax = 1;
    sound = interpolate(local, [90, 125], [0, 1], { ...clamp, easing: ease });
  } else {
    wax = interpolate(local, [15, 85], [0, 1], { ...clamp, easing: ease });
    sound = 1 - interpolate(local, [30, 95], [0, 0.92], { ...clamp, easing: ease });
  }

  // coton-tige : va-et-vient léger qui progresse de gauche à droite
  const swabX = -80 + sweep * 160 + (swab ? Math.sin(local / 4) * 10 * (sweep > 0 && sweep < 1 ? 1 : 0) : 0);

  return (
    <svg width={width} height={(width * 560) / 800} viewBox="0 0 800 560" style={{ display: "block" }}>
      {/* linge posé sous la zone de travail */}
      <rect x={150} y={500} width={500} height={26} rx={13} fill={C.mint} stroke={C.ink} strokeWidth={6} />
      <g transform={`translate(${down ? 420 : 400} ${down ? 250 : 300}) rotate(${rot}) scale(${down ? 0.82 : 1})`}>
        <Bud>
          {!down && <Waves k={sound} local={local} />}
          {/* cérumen */}
          {SPECKS.map(([x, y, r], i) => {
            let o = 1;
            let dx = 0;
            let dy = 0;
            let s = 1;
            if (swab) {
              // le grain disparaît quand le coton-tige est passé dessus
              const passed = interpolate(swabX, [x - 14, x + 18], [0, 1], clamp);
              o = 1 - passed;
              dy = -passed * 16;
            } else if (down) {
              // repère tourné de 180° : « -y » local = vers le bas à l'écran
              const t = Math.min(1, Math.max(0, fall * 1.5 - i * 0.09));
              dy = -t * (150 + (i % 3) * 5); // les grains se posent sur le linge
              dx = Math.sin(i * 2.1) * 26 * t;
            } else {
              const t = Math.min(1, Math.max(0, wax * SPECKS.length - i));
              s = t;
              o = t;
            }
            return o > 0.02 ? <circle key={i} cx={x + dx} cy={-136 + y * 0.5 + dy} r={r * s} fill={WAX} stroke={C.ink} strokeWidth={4} opacity={o} /> : null;
          })}
          {/* coton-tige sec */}
          {swab && (
            <g opacity={interpolate(local, [8, 20, 100, 112], [0, 1, 1, 0], clamp)} transform={`translate(${swabX} -158) rotate(-28)`}>
              <rect x={-7} y={-190} width={14} height={180} rx={7} fill={C.sun} stroke={C.ink} strokeWidth={5} />
              <ellipse cx={0} cy={-4} rx={22} ry={30} fill={C.white} stroke={C.ink} strokeWidth={6} />
              <ellipse cx={0} cy={12} rx={12} ry={8} fill={WAX} opacity={sweep * 0.9} />
            </g>
          )}
        </Bud>
      </g>
      {/* mode clog : croix sur le son quand la grille est bouchée */}
      {!swab && !down && (
        <g opacity={interpolate(local, [95, 110], [0, 1], clamp)} stroke={C.coral} strokeWidth={12} strokeLinecap="round">
          <path d="M360 42 L440 112" />
          <path d="M440 42 L360 112" />
        </g>
      )}
      {/* mode swab : coche quand le son revient */}
      {swab && (
        <path d="M600 150 l26 28 l50 -62" stroke={C.teal} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={interpolate(local, [112, 126], [0, 1], clamp)} />
      )}
      {/* mode down : flèche vers le bas à côté de la grille */}
      {down && (
        <g opacity={interpolate(local, [50, 64, 120, 134], [0, 1, 1, 0.5], clamp)} stroke={C.coral} strokeWidth={10} strokeLinecap="round" fill="none">
          <path d="M610 330 V450" />
          <path d="M610 450 l-18 -24 M610 450 l18 -24" />
        </g>
      )}
    </svg>
  );
};
