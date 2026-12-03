// Schéma de face, vu de l'habitacle : un pare-brise au-dessus de la planche de bord.
// Modes : "film" (les vapeurs de la planche de bord montent et déposent un voile gras sur le verre),
// "smear" (un chiffon sale ou trop mouillé étale le voile en traces courbes au lieu de l'enlever),
// "spray" (pulvérisé sur la vitre : ça coule sur la planche de bord ; pulvérisé sur le chiffon : rien ne coule),
// "buff" (passes horizontales au chiffon humide, puis passes verticales au chiffon sec : le verre devient net).
// Aucun texte dans le SVG : le titre vient des annotations.
import React from "react";
import { interpolate, Easing } from "remotion";
import { C } from "../../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.inOut(Easing.cubic);
const GLASS = "#CFE9F5";
const DASH = "#8A95A5";
const TOP = 90;
const BOT = 380;
/** Contour du pare-brise (trapèze aux coins arrondis). */
const SHIELD = `M170 ${TOP} H630 Q656 ${TOP} 664 ${TOP + 24} L742 ${BOT - 26} Q748 ${BOT} 722 ${BOT} H78 Q52 ${BOT} 58 ${BOT - 26} L136 ${TOP + 24} Q144 ${TOP} 170 ${TOP} Z`;

/** Chiffon plié, centré sur (x, y). */
const Cloth: React.FC<{ x: number; y: number; fill: string; dirty?: boolean; rot?: number }> = ({ x, y, fill, dirty, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-46} y={-32} width={92} height={64} rx={14} fill={fill} stroke={C.ink} strokeWidth={7} />
    <path d="M-46 -6 H46" stroke={C.ink} strokeWidth={4} opacity={0.35} />
    {dirty && <path d="M-26 8 q10 -14 22 0 t24 -2" stroke={C.muted} strokeWidth={9} fill="none" strokeLinecap="round" />}
  </g>
);

/** Pulvérisateur, buse vers la droite, posé sur (x, y). */
const Sprayer: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-26} y={0} width={52} height={86} rx={12} fill={C.white} stroke={C.ink} strokeWidth={7} />
    <rect x={-22} y={38} width={44} height={44} rx={8} fill={C.teal} opacity={0.55} />
    <path d="M-14 0 V-22 H30 V-6 H12 V0 Z" fill={C.ink} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
    <path d="M6 -4 q16 8 8 26" stroke={C.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);

const Cross: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={34} fill={C.white} stroke={C.coral} strokeWidth={8} />
    <path d={`M${x - 14} ${y - 14} l28 28 M${x + 14} ${y - 14} l-28 28`} stroke={C.coral} strokeWidth={9} strokeLinecap="round" />
  </g>
);
const Check: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={34} fill={C.white} stroke={C.teal} strokeWidth={8} />
    <path d={`M${x - 16} ${y + 1} l11 12 l21 -25`} stroke={C.teal} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const WindshieldHaze: React.FC<{ mode: string; local: number; width?: number }> = ({ mode, local, width = 800 }) => {
  const film = mode === "film";
  const smear = mode === "smear";
  const spray = mode === "spray";
  const buff = !film && !smear && !spray;

  // film : le voile s'épaissit ; smear / buff : on part d'un verre voilé
  const haze = film ? interpolate(local, [15, 110], [0, 0.72], { ...clamp, easing: ease }) : smear ? 0.5 : 0;

  // smear : le chiffon décrit trois arcs, les traces restent
  const sweep = (i: number) => interpolate(local, [12 + i * 36, 44 + i * 36], [0, 1], { ...clamp, easing: ease });
  const arc = (i: number, k: number) => {
    const y0 = TOP + 70 + i * 78;
    const x = 150 + 500 * (i % 2 ? 1 - k : k);
    return { x, y: y0 - Math.sin(k * Math.PI) * 34 };
  };

  // spray : phase 1 sur la vitre (ça coule), phase 2 sur le chiffon
  const p1 = interpolate(local, [0, 8, 70, 82], [0, 1, 1, 0], clamp);
  const p2 = interpolate(local, [82, 94], [0, 1], clamp);
  const run = interpolate(local, [18, 66], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const drips = [250, 320, 395, 470, 540];

  // buff : 3 passes horizontales (humide) puis 4 passes verticales (sec)
  const rowH = (BOT - TOP) / 3;
  const colW = 700 / 4;
  const wet = (i: number) => interpolate(local, [6 + i * 18, 24 + i * 18], [0, 1], { ...clamp, easing: ease });
  const dry = (i: number) => interpolate(local, [66 + i * 17, 83 + i * 17], [0, 1], { ...clamp, easing: ease });
  const wetIdx = [0, 1, 2].find((i) => wet(i) > 0 && wet(i) < 1);
  const dryIdx = [0, 1, 2, 3].find((i) => dry(i) > 0 && dry(i) < 1);

  return (
    <svg width={width} height={(width * 560) / 800} viewBox="0 0 800 560" style={{ display: "block" }}>
      <clipPath id="wh-glass">
        <path d={SHIELD} />
      </clipPath>
      {/* soleil (mode film : la chaleur) */}
      {film && (
        <g>
          <circle cx={706} cy={70} r={34} fill={C.sun} stroke={C.ink} strokeWidth={7} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i * Math.PI) / 4 + local / 60;
            return <path key={i} d={`M${706 + Math.cos(a) * 46} ${70 + Math.sin(a) * 46} L${706 + Math.cos(a) * 62} ${70 + Math.sin(a) * 62}`} stroke={C.sun} strokeWidth={8} strokeLinecap="round" />;
          })}
        </g>
      )}
      {/* verre */}
      <path d={SHIELD} fill={GLASS} />
      <g clipPath="url(#wh-glass)">
        {/* reflet */}
        <path d={`M210 ${BOT} L330 ${TOP} H380 L260 ${BOT} Z`} fill={C.white} opacity={0.35} />
        {(film || smear) && <rect x={40} y={TOP} width={720} height={BOT - TOP} fill={C.white} opacity={haze} />}
        {film &&
          [0, 1, 2, 3, 4].map((i) => {
            const x = 150 + i * 125;
            const rise = ((local * 1.6 + i * 37) % 150) / 150;
            return (
              <path
                key={i}
                d={`M${x} ${BOT - rise * 210} q-16 -18 0 -36 t0 -36`}
                stroke={C.coral}
                strokeWidth={7}
                fill="none"
                strokeLinecap="round"
                opacity={interpolate(rise, [0, 0.15, 0.8, 1], [0, 0.9, 0.7, 0], clamp)}
              />
            );
          })}
        {smear &&
          [0, 1, 2].map((i) => {
            const k = sweep(i);
            if (k <= 0) return null;
            const pts = Array.from({ length: 13 }, (_, j) => arc(i, (k * j) / 12));
            const d = pts.map((p, j) => `${j ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
            return (
              <g key={i}>
                <path d={d} stroke={C.white} strokeWidth={34} fill="none" strokeLinecap="round" opacity={0.85} />
                <path d={d} stroke={C.muted} strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray="22 16" opacity={0.6} />
              </g>
            );
          })}
        {spray && p1 > 0 && (
          <g opacity={p1}>
            {drips.map((x, i) => {
              const len = Math.max(0, run * (BOT - 170) - i * 14);
              return (
                <g key={i}>
                  <path d={`M${x} 170 v${len}`} stroke={C.teal} strokeWidth={9} strokeLinecap="round" opacity={0.8} />
                  <ellipse cx={x} cy={170 + len} rx={9} ry={12} fill={C.teal} />
                </g>
              );
            })}
            {Array.from({ length: 10 }, (_, i) => (
              <circle key={`m${i}`} cx={230 + ((i * 73) % 330)} cy={140 + ((i * 41) % 60)} r={6} fill={C.teal} opacity={0.7} />
            ))}
          </g>
        )}
        {buff && (
          <>
            {/* voile de départ, effacé colonne par colonne par le chiffon sec */}
            <rect x={40} y={TOP} width={720} height={BOT - TOP} fill={C.white} opacity={0.55} />
            {[0, 1, 2].map((i) => {
              const k = wet(i);
              if (k <= 0) return null;
              return <rect key={i} x={50} y={TOP + i * rowH} width={700 * k} height={rowH} fill={C.teal} opacity={0.22} />;
            })}
            {[0, 1, 2].map((i) => {
              const k = wet(i);
              if (k <= 0) return null;
              return <path key={`l${i}`} d={`M60 ${TOP + (i + 0.5) * rowH} H${60 + 680 * k}`} stroke={C.white} strokeWidth={6} strokeLinecap="round" strokeDasharray="30 18" opacity={0.9} />;
            })}
            {[0, 1, 2, 3].map((i) => {
              const k = dry(i);
              if (k <= 0) return null;
              return <rect key={`d${i}`} x={50 + i * colW} y={TOP} width={colW + 1} height={(BOT - TOP) * k} fill={GLASS} />;
            })}
            {[0, 1, 2, 3].map((i) => (dry(i) >= 1 ? <path key={`s${i}`} d={`M${50 + (i + 0.35) * colW} ${TOP + 40} l26 -26 M${50 + (i + 0.6) * colW} ${TOP + 86} l18 -18`} stroke={C.white} strokeWidth={7} strokeLinecap="round" /> : null))}
          </>
        )}
      </g>
      <path d={SHIELD} fill="none" stroke={C.ink} strokeWidth={10} strokeLinejoin="round" />
      {/* rétroviseur */}
      <path d={`M400 ${TOP} v18`} stroke={C.ink} strokeWidth={8} />
      <rect x={352} y={TOP + 16} width={96} height={30} rx={10} fill={C.ink} />
      {/* planche de bord et volant */}
      <path d={`M30 ${BOT + 4} H770 Q790 ${BOT + 4} 790 ${BOT + 26} V520 H10 V${BOT + 26} Q10 ${BOT + 4} 30 ${BOT + 4} Z`} fill={DASH} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <circle cx={210} cy={500} r={78} fill="none" stroke={C.ink} strokeWidth={16} />
      <circle cx={210} cy={500} r={20} fill={C.ink} />
      {/* flaque sur la planche de bord (spray, phase 1) */}
      {spray && p1 > 0 && (
        <g opacity={p1 * interpolate(run, [0.75, 1], [0, 1], clamp)}>
          <ellipse cx={400} cy={BOT + 30} rx={200 * interpolate(run, [0.75, 1], [0.3, 1], clamp)} ry={13} fill={C.coral} opacity={0.85} />
        </g>
      )}
      {spray && (
        <>
          <g opacity={p1}>
            <Sprayer x={640} y={150} rot={-100} />
          </g>
          <Cross x={676} y={BOT + 60} o={p1 * interpolate(local, [56, 66], [0, 1], clamp)} />
          <g opacity={p2}>
            <Cloth x={400} y={250} fill={C.teal} />
            {Array.from({ length: 7 }, (_, i) => (
              <circle key={i} cx={452 + ((i * 29) % 60)} cy={222 + ((i * 17) % 50)} r={5} fill={C.teal} opacity={interpolate(local, [96 + i * 3, 104 + i * 3], [0, 0.9], clamp)} />
            ))}
            <Sprayer x={580} y={210} rot={-100} />
            <Check x={676} y={BOT + 60} o={interpolate(local, [112, 122], [0, 1], clamp)} />
          </g>
        </>
      )}
      {/* chiffons mobiles */}
      {smear &&
        (() => {
          const i = sweep(2) > 0 ? 2 : sweep(1) > 0 ? 1 : 0;
          const p = arc(i, sweep(i));
          return <Cloth x={p.x} y={p.y} fill="#B9C2CE" dirty rot={i % 2 ? 8 : -8} />;
        })()}
      {smear && <Cross x={676} y={BOT + 60} o={interpolate(local, [112, 124], [0, 1], clamp)} />}
      {buff && wetIdx !== undefined && <Cloth x={60 + 680 * wet(wetIdx)} y={TOP + (wetIdx + 0.5) * rowH} fill={C.teal} />}
      {buff && wetIdx === undefined && dryIdx !== undefined && <Cloth x={50 + (dryIdx + 0.5) * colW} y={TOP + (BOT - TOP) * dry(dryIdx)} fill={C.sun} rot={90} />}
      {buff && (
        <>
          <g opacity={interpolate(local, [6, 14, 58, 66], [0, 1, 1, 0], clamp)}>
            <path d="M330 46 H470 M330 46 l18 -13 M330 46 l18 13 M470 46 l-18 -13 M470 46 l-18 13" stroke={C.teal} strokeWidth={8} strokeLinecap="round" fill="none" />
          </g>
          <g opacity={interpolate(local, [66, 74], [0, 1], clamp)}>
            <path d={`M770 ${TOP + 60} V${BOT - 60} M770 ${BOT - 60} l-13 -18 M770 ${BOT - 60} l13 -18`} stroke={C.coral} strokeWidth={8} strokeLinecap="round" fill="none" />
          </g>
          <Check x={676} y={BOT + 60} o={interpolate(local, [134, 144], [0, 1], clamp)} />
        </>
      )}
    </svg>
  );
};
