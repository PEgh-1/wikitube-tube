// Schéma en coupe : le pavé de saumon à la poêle.
// Modes : "dry" (gouttes d'eau sous la peau : vapeur au lieu de croustillant), "press" (la spatule plaque le pavé, toute la peau touche la poêle),
// "skin" (côté peau, la chaleur monte, la couleur cuite grimpe aux trois quarts), "flip" (retourné, peau dorée au-dessus, finition courte),
// "temp" (sonde dans la partie la plus épaisse, point qui pulse), "rest" (repos sur l'assiette, peau vers le haut).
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
const RAW = "#F26B3A";
const COOKED = "#F9C3AE";
const SILVER = "#9AA6B5";
const GOLD = "#C98A3A";
const WATER = "#8FD0E8";

const X0 = 240; // bord gauche du pavé
const X1 = 560; // bord droit
const BASE = 372; // fond de la poêle
const H = 80; // épaisseur du pavé

export const SalmonPan: React.FC<{ mode: string; local: number; width?: number }> = ({ mode, local, width = 800 }) => {
  const label = (x: number, y: number, text: string, size = 40, color: string = C.ink, anchor: "start" | "middle" | "end" = "start") => (
    <text x={x} y={y} fontFamily={HAND} fontWeight={700} fontSize={fitSize(text, size, x, anchor)} fill={color} textAnchor={anchor}>
      {text}
    </text>
  );
  const pulse = 1 + Math.sin(local / 5) * 0.08;
  const flipped = mode === "flip" || mode === "temp" || mode === "rest";
  const onPlate = mode === "rest";
  const heat = mode === "press" || mode === "skin" || mode === "flip";

  // bords qui se relèvent (mode "press" : la spatule les remet à plat)
  const pressed = mode === "press" ? interpolate(local, [10, 50], [0, 1], { ...clamp, easing: ease }) : 0;
  const curl = mode === "press" ? 1 - pressed : 0;
  const lift = curl * 26;
  // part du flanc déjà cuite (0 = cru, 1 = cuit jusqu'en haut)
  const climb =
    mode === "skin"
      ? interpolate(local, [12, 110], [0.06, 0.75], { ...clamp, easing: ease })
      : mode === "flip"
        ? interpolate(local, [30, 115], [0.75, 1], { ...clamp, easing: ease })
        : flipped
          ? 1
          : mode === "press"
            ? 0.05
            : 0;
  const skinColor = mode === "dry" || mode === "press" ? SILVER : GOLD;

  // contour du pavé, peau en bas (retourné ensuite par symétrie verticale)
  const yEnd = BASE - lift;
  const yMid = BASE + lift; // point de contrôle : le milieu reste posé sur la poêle
  const body = `M${X0} ${yEnd} Q${X0 - 6} ${yEnd - H + 10} ${X0 + 60} ${yEnd - H + 4} Q400 ${BASE - H - 12 + lift} ${X1 - 50} ${yEnd - H + 8} Q${X1 + 8} ${yEnd - H + 20} ${X1} ${yEnd} Q400 ${yMid} ${X0} ${yEnd} Z`;
  const skinLine = `M${X0 + 6} ${yEnd - 4} Q400 ${yMid - 4} ${X1 - 6} ${yEnd - 4}`;
  const clipId = `salmon-clip-${mode}`;
  const dy = onPlate ? 40 : 0; // l'assiette est plus basse que le fond de la poêle
  const mirror = flipped ? `translate(0 ${2 * BASE - H + dy}) scale(1 -1)` : undefined;
  const cookedH = climb >= 1 ? H + 40 : climb * (H + 2); // le haut du pavé reste cru tant que la couleur n'a pas tout grimpé

  // spatule
  const spatY = (pressed - 1) * 50;

  return (
    <svg width={width} height={(width * 560) / 800} viewBox="0 0 800 560" style={{ display: "block" }}>
      <defs>
        <clipPath id={clipId}>
          <path d={body} />
        </clipPath>
      </defs>

      {/* poêle ou assiette */}
      {onPlate ? (
        <path d="M150 400 Q400 452 650 400" fill={C.white} stroke={C.ink} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <>
          <path d="M170 330 V372 Q170 396 200 396 H600 Q630 396 630 372 V330" fill="#DDE3EC" stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
          <path d="M630 350 H750" stroke={C.ink} strokeWidth={16} strokeLinecap="round" />
          {(heat || mode === "dry") &&
            [250, 330, 410, 490, 570].map((x, i) => (
              <path
                key={x}
                d={`M${x} 470 q-12 -24 0 -44 q12 20 0 44 Z`}
                fill={C.coral}
                stroke={C.ink}
                strokeWidth={5}
                strokeLinejoin="round"
                transform={`translate(0 ${Math.sin(local / 4 + i) * 3})`}
              />
            ))}
        </>
      )}

      {/* le pavé en coupe */}
      <g transform={mirror}>
        <path d={body} fill={RAW} />
        <g clipPath={`url(#${clipId})`}>
          <rect x={X0 - 20} y={BASE + 30 - cookedH - 30} width={X1 - X0 + 40} height={cookedH + 30} fill={COOKED} />
        </g>
        <path d={body} fill="none" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
        <path d={skinLine} fill="none" stroke={skinColor} strokeWidth={11} strokeLinecap="round" />
      </g>

      {/* ---------- peau mouillée : de la vapeur au lieu du croustillant ---------- */}
      {mode === "dry" && (
        <>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={X0 + 30 + i * 52} cy={BASE + 4 + Math.sin(local / 6 + i) * 2} r={8 * (i % 2 ? 1 : pulse)} fill={WATER} stroke={C.ink} strokeWidth={4} />
          ))}
          {[200, 600].map((x, i) =>
            [0, 1].map((j) => {
              const k = frac(local / 40 + i / 2 + j / 2);
              return (
                <path
                  key={`${x}-${j}`}
                  d={`M${x + (i ? 1 : -1) * j * 26} ${330 - k * 110} q-16 -16 0 -32 q16 -16 0 -32`}
                  fill="none"
                  stroke={C.teal}
                  strokeWidth={8}
                  strokeLinecap="round"
                  opacity={1 - k}
                />
              );
            }),
          )}
          {label(400, 110, "A wet fillet steams", 48, C.ink, "middle")}
          {label(400, 540, "Soft skin that sticks", 42, C.coral, "middle")}
        </>
      )}

      {/* ---------- la spatule plaque le pavé ---------- */}
      {mode === "press" && (
        <>
          <g transform={`translate(0 ${spatY})`}>
            <rect x={300} y={BASE - H - 34} width={200} height={16} rx={6} fill="#AEB6C4" stroke={C.ink} strokeWidth={7} />
            <path d={`M500 ${BASE - H - 26} L640 ${BASE - H - 90}`} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
          </g>
          {[330, 400, 470].map((x) => (
            <path key={x} d={`M${x} ${BASE - H - 96} v34 m-12 -14 l12 14 l12 -14`} fill="none" stroke={C.coral} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={pressed * (0.6 + Math.sin(local / 5) * 0.4)} />
          ))}
          {label(400, 110, "Press for about 10 seconds", 46, C.ink, "middle")}
          {label(400, 540, "The whole skin stays flat", 42, C.teal, "middle")}
        </>
      )}

      {/* ---------- côté peau : la couleur cuite grimpe ---------- */}
      {mode === "skin" && (
        <>
          <path d={`M${X0 - 24} ${BASE - 0.75 * (H + 2)} H${X1 + 24}`} stroke={C.ink} strokeWidth={5} strokeDasharray="12 10" strokeLinecap="round" opacity={0.7} />
          <path d={`M${X0 - 36} ${BASE - 8} V${BASE - cookedH + 6}`} stroke={C.coral} strokeWidth={8} strokeLinecap="round" />
          <path d={`M${X0 - 48} ${BASE - cookedH + 18} L${X0 - 36} ${BASE - cookedH + 4} L${X0 - 24} ${BASE - cookedH + 18}`} fill="none" stroke={C.coral} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
          {label(400, 110, "Skin side down: 4–6 min", 46, C.ink, "middle")}
          {label(400, 540, "Three quarters up: flip", 42, C.coral, "middle")}
        </>
      )}

      {/* ---------- retourné : peau dorée au-dessus ---------- */}
      {mode === "flip" && (
        <>
          <path d="M150 300 Q110 210 190 170" fill="none" stroke={C.teal} strokeWidth={9} strokeLinecap="round" />
          <path d="M166 160 L192 170 L180 196" fill="none" stroke={C.teal} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          {[300, 400, 500].map((x, i) => (
            <path key={x} d={`M${x - 10} ${BASE - H - 22} l10 -${12 * pulse} l10 ${12 * pulse}`} fill="none" stroke={GOLD} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={0.6 + Math.sin(local / 6 + i) * 0.4} />
          ))}
          {label(400, 110, "Flip just once", 48, C.ink, "middle")}
          {label(400, 540, "Finish 1–2 min, skin on top", 42, GOLD, "middle")}
        </>
      )}

      {/* ---------- sonde dans la partie la plus épaisse ---------- */}
      {mode === "temp" &&
        (() => {
          const probe = interpolate(local, [8, 40], [0, 1], { ...clamp, easing: ease });
          const py = BASE - H / 2 - 4;
          return (
            <>
              <g transform={`rotate(14 400 ${py}) translate(${-(1 - probe) * 150} 0)`}>
                <path d={`M120 ${py} H400`} stroke="#8D97A8" strokeWidth={7} strokeLinecap="round" />
                <rect x={60} y={py - 30} width={70} height={60} rx={12} fill={C.white} stroke={C.ink} strokeWidth={8} />
              </g>
              <circle cx={400} cy={py} r={16 * pulse} fill={C.coral} opacity={probe} />
              {label(400, 110, "145°F / 63°C", 52, C.ink, "middle")}
              {label(400, 540, "In the thickest part", 42, C.coral, "middle")}
            </>
          );
        })()}

      {/* ---------- repos sur l'assiette ---------- */}
      {onPlate && (
        <>
          {[310, 400, 490].map((x, i) => (
            <path key={x} d={`M${x} ${BASE - H + dy - 18} q${Math.sin(local / 8 + i) * 14} -16 0 -32 q${-Math.sin(local / 8 + i) * 14} -16 0 -32`} fill="none" stroke={C.teal} strokeWidth={8} strokeLinecap="round" opacity={0.8} />
          ))}
          {label(400, 110, "Rest 2–3 min", 48, C.ink, "middle")}
          {label(400, 520, "Skin side up stays crisp", 42, C.teal, "middle")}
        </>
      )}
    </svg>
  );
};
