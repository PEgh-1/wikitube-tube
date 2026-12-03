// Schéma en coupe : la poêle en fonte et sa surface (aucun texte dans le SVG, les légendes sont portées par les encarts).
// Modes : "layer" (la fonte + la fine couche d'huile cuite, le culottage, qui se construit strate par strate),
// "pores" (le torchon passe, l'eau reste dans les pores ; la flamme la fait partir en vapeur),
// "bond" (un film d'huile très fin, la chaleur, un filet de fumée : l'huile fonce et se lie à la fonte).
import React from "react";
import { interpolate, interpolateColors, Easing } from "remotion";
import { C } from "../../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.inOut(Easing.cubic);
const IRON = "#5B6472";
const WATER = "#7CC4E8";
const L = 130; // bord gauche du bloc de fonte (vue agrandie)
const R = 670;
const TOP = 330; // surface de la fonte
const BOT = 440;
const PORES = [190, 290, 400, 510, 610];

/** Petite poêle vue en coupe, en haut du cadre, avec la loupe qui renvoie à la vue agrandie. */
const Pan: React.FC = () => (
  <g>
    <path d="M250 96 L274 170 H526 L550 96" fill={IRON} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
    <path d="M268 96 L286 156 H514 L532 96 Z" fill={C.paper} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
    <path d="M550 108 H700" stroke={C.ink} strokeWidth={16} strokeLinecap="round" />
    <circle cx={400} cy={160} r={30} fill="none" stroke={C.coral} strokeWidth={7} />
    <path d="M378 182 L170 292 M422 182 L630 292" stroke={C.coral} strokeWidth={5} strokeLinecap="round" strokeDasharray="4 14" />
  </g>
);

/** Flammes sous le bloc, d'intensité `k` (0 à 1). */
const Flames: React.FC<{ k: number; local: number }> = ({ k, local }) => (
  <g opacity={k}>
    {[0, 1, 2, 3, 4].map((i) => {
      const x = 200 + i * 100;
      const h = 44 + Math.sin(local / 5 + i * 1.9) * 9;
      return (
        <g key={i}>
          <path d={`M${x - 22} 532 Q${x - 26} ${532 - h * 0.6} ${x} ${532 - h} Q${x + 26} ${532 - h * 0.6} ${x + 22} 532 Z`} fill={C.coral} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M${x - 9} 532 Q${x - 10} ${532 - h * 0.35} ${x} ${532 - h * 0.55} Q${x + 10} ${532 - h * 0.35} ${x + 9} 532 Z`} fill={C.sun} />
        </g>
      );
    })}
  </g>
);

/** Volute (vapeur ou fumée) qui monte depuis (x, y). */
const Wisp: React.FC<{ x: number; y: number; rise: number; color: string; local: number; w?: number }> = ({ x, y, rise, color, local, w = 7 }) => {
  const s = Math.sin(local / 9 + x) * 10;
  return (
    <path
      d={`M${x} ${y} q${-16 + s} ${-rise * 0.25} 0 ${-rise * 0.5} q${16 - s} ${-rise * 0.25} 0 ${-rise * 0.5}`}
      stroke={color}
      strokeWidth={w}
      fill="none"
      strokeLinecap="round"
    />
  );
};

export const CastIronPan: React.FC<{ mode: string; local: number; width?: number }> = ({ mode, local, width = 800 }) => {
  const pores = mode === "pores";
  const bond = mode === "bond";
  const layer = !pores && !bond;

  // surface de la fonte : lisse (layer, bond) ou creusée de pores (pores)
  const surface = pores
    ? `M${L} ${TOP} ` + PORES.map((x) => `H${x - 22} q4 46 22 46 q18 0 22 -46`).join(" ") + ` H${R}`
    : `M${L} ${TOP} H${R}`;

  // ---- mode layer : trois strates de culottage se déposent l'une après l'autre
  const strata = [0, 1, 2].map((i) => interpolate(local, [18 + i * 34, 44 + i * 34], [0, 1], { ...clamp, easing: ease }));

  // ---- mode pores : le torchon passe (0-45), puis la flamme sèche les pores (55-130)
  const towelX = interpolate(local, [4, 46], [L - 150, R + 30], { ...clamp, easing: ease });
  const film = 1 - interpolate(local, [8, 44], [0, 1], clamp); // eau de surface essuyée par le torchon
  const heat = interpolate(local, [50, 64], [0, 1], clamp);
  const dry = interpolate(local, [64, 128], [0, 1], { ...clamp, easing: ease });

  // ---- mode bond : film d'huile (0-30), chaleur (30+), fumée (60-120), l'huile fonce
  const oilIn = interpolate(local, [4, 30], [0, 1], { ...clamp, easing: ease });
  const bHeat = interpolate(local, [30, 44], [0, 1], clamp);
  const cure = interpolate(local, [58, 122], [0, 1], { ...clamp, easing: ease });
  const oilColor = interpolateColors(cure, [0, 1], [C.sun, C.ink]);
  const smoke = interpolate(local, [56, 70, 112, 132], [0, 1, 1, 0.35], clamp);

  return (
    <svg width={width} height={(width * 560) / 800} viewBox="0 0 800 560" style={{ display: "block" }}>
      <Pan />
      {/* bloc de fonte agrandi */}
      <path d={`${surface} V${BOT} H${L} Z`} fill={IRON} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <circle key={i} cx={168 + i * 66} cy={404 + (i % 2) * 14} r={4} fill={C.ink} opacity={0.35} />
      ))}

      {layer && (
        <>
          {strata.map((k, i) =>
            k > 0.01 ? (
              <rect key={i} x={L + 4} y={TOP - 4 - (i + 1) * 20} width={(R - L - 8) * k} height={18} rx={6} fill={i === 2 ? C.ink : i === 1 ? "#2C3D57" : "#3D4E68"} stroke={C.ink} strokeWidth={4} />
            ) : null,
          )}
          {/* reflet : la surface devient lisse et brillante */}
          <path d={`M${L + 40} ${TOP - 56} H${L + 40 + 300 * strata[2]}`} stroke={C.white} strokeWidth={5} strokeLinecap="round" opacity={0.85 * strata[2]} />
          {/* goutte d'huile qui alimente les strates */}
          <g opacity={interpolate(local, [0, 10, 100, 116], [0, 1, 1, 0], clamp)}>
            <path d={`M${L + 30 + ((local * 4.6) % (R - L - 60))} 232 q-16 26 0 36 q16 -10 0 -36 Z`} fill={C.sun} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
          </g>
        </>
      )}

      {pores && (
        <>
          {/* eau dans les pores : elle rétrécit sous la chaleur */}
          {PORES.map((x, i) => {
            const k = 1 - interpolate(dry, [i * 0.08, 0.6 + i * 0.08], [0, 1], clamp);
            return k > 0.03 ? <ellipse key={i} cx={x} cy={TOP + 30 - k * 4} rx={15 * k} ry={15 * k} fill={WATER} stroke={C.ink} strokeWidth={4} /> : null;
          })}
          {/* eau de surface, emportée par le torchon */}
          {film > 0.02 && towelX + 130 < R - 10 && <path d={`M${Math.max(L + 6, towelX + 130)} ${TOP - 9} H${R - 6}`} stroke={WATER} strokeWidth={12} strokeLinecap="round" opacity={0.9} />}
          {/* torchon */}
          {local < 52 && (
            <g opacity={interpolate(local, [0, 4, 44, 52], [0, 1, 1, 0], clamp)}>
              <rect x={towelX} y={TOP - 62} width={130} height={56} rx={14} fill={C.white} stroke={C.ink} strokeWidth={6} />
              <path d={`M${towelX + 22} ${TOP - 44} H${towelX + 108} M${towelX + 22} ${TOP - 26} H${towelX + 108}`} stroke={C.teal} strokeWidth={5} strokeLinecap="round" />
            </g>
          )}
          {/* vapeur */}
          {PORES.map((x, i) => (
            <g key={i} opacity={heat * (1 - interpolate(dry, [0.55 + i * 0.08, 0.8 + i * 0.05], [0, 1], clamp))}>
              <Wisp x={x} y={TOP - 14} rise={70 + ((local * 1.2 + i * 17) % 40)} color={WATER} local={local} />
            </g>
          ))}
          <Flames k={heat} local={local} />
          {/* coche : sec jusque dans les pores */}
          <g opacity={interpolate(dry, [0.9, 1], [0, 1], clamp)}>
            <circle cx={400} cy={250} r={34} fill={C.teal} stroke={C.ink} strokeWidth={6} />
            <path d="M384 250 l12 13 l22 -26" stroke={C.white} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </>
      )}

      {bond && (
        <>
          {/* film d'huile très fin, qui fonce en cuisant */}
          <rect x={L + 4} y={TOP - 18} width={(R - L - 8) * oilIn} height={14} rx={6} fill={oilColor} stroke={C.ink} strokeWidth={4} />
          {/* liaisons : l'huile s'accroche à la fonte */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <path key={i} d={`M${170 + i * 58} ${TOP - 4} v${6 + 18 * cure}`} stroke={C.ink} strokeWidth={6} strokeLinecap="round" opacity={cure} />
          ))}
          {/* fumée */}
          {[250, 400, 550].map((x, i) => (
            <g key={x} opacity={smoke * (i === 1 ? 1 : 0.7)}>
              <Wisp x={x} y={TOP - 28} rise={64 + ((local * 1.1 + i * 23) % 36)} color={C.muted} local={local} w={8} />
            </g>
          ))}
          <path d={`M${L + 40} ${TOP - 11} H${L + 40 + 300 * cure}`} stroke={C.white} strokeWidth={4} strokeLinecap="round" opacity={0.8 * cure} />
          <Flames k={bHeat} local={local} />
        </>
      )}
    </svg>
  );
};
