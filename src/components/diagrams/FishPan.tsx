// Schéma en coupe : le filet de poisson blanc à la poêle.
// Modes : "dry" (gouttes d'eau sous le filet : de la vapeur au lieu d'une croûte), "hot" (poêle seule : l'huile frémit et coule),
// "sear" (le filet ne bouge pas, la croûte dorée se forme et la chair devient opaque, de bas en haut, jusqu'à mi-hauteur),
// "flip" (un seul retournement, le dessus est doré, la deuxième face finit de cuire), "done" (opaque jusqu'au centre, la fourchette détache des lamelles).
// Aucun texte sur le trajet d'un objet animé ; les légendes ne disent que ce que dit le script.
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
const RAW = "#C9D5DC"; // chair crue : grise, translucide
const COOKED = "#FFFBF0"; // chair cuite : blanche, opaque
const GOLD = "#C98A3A";
const OIL = "#F3DC94";
const WATER = "#8FD0E8";

const X0 = 240; // bord gauche du filet
const X1 = 560; // bord droit
const BASE = 372; // dessous du filet posé dans la poêle
const H = 76; // épaisseur du filet

export const FishPan: React.FC<{ mode: string; local: number; width?: number }> = ({ mode, local, width = 800 }) => {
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
  const pulse = 1 + Math.sin(local / 5) * 0.08;

  /** La poêle en coupe, avec sa poignée, l'huile au fond et, si besoin, les flammes. */
  const pan = (flame: boolean, oilTop = BASE) => (
    <>
      <rect x={176} y={oilTop} width={448} height={391 - oilTop} fill={OIL} />
      <path d="M170 330 V372 Q170 396 200 396 H600 Q630 396 630 372 V330" fill="none" stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
      <path d="M630 350 H750" stroke={C.ink} strokeWidth={16} strokeLinecap="round" />
      {flame &&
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
  );

  /** Contour du filet, dessous à plat sur la poêle (la symétrie verticale le retourne ensuite). */
  const body = `M${X0} ${BASE} Q${X0 - 6} ${BASE - H + 10} ${X0 + 60} ${BASE - H + 4} Q400 ${BASE - H - 12} ${X1 - 50} ${BASE - H + 8} Q${X1 + 8} ${BASE - H + 20} ${X1} ${BASE} Z`;

  /**
   * Le filet : chair crue (grise), chair cuite qui monte depuis le dessous (`fromBottom`) et, après le retournement, depuis le dessus (`fromTop`),
   * croûte dorée sur la face du dessous (`crust` : 0 à 1) et, si `topCrust`, sur la face du dessus.
   */
  const fillet = (id: string, opts: { fromBottom: number; fromTop?: number; crust: number; extra?: React.ReactNode }) => {
    const { fromBottom, fromTop = 0, crust, extra } = opts;
    return (
      <>
        <defs>
          <clipPath id={id}>
            <path d={body} />
          </clipPath>
        </defs>
        <path d={body} fill={RAW} />
        <g clipPath={`url(#${id})`}>
          <ellipse cx={380} cy={BASE - H + 16} rx={70} ry={5} fill={C.white} opacity={0.55} />
          <rect x={X0 - 20} y={BASE + 10 - fromBottom} width={X1 - X0 + 40} height={fromBottom + 10} fill={COOKED} />
          {fromTop > 0 && <rect x={X0 - 20} y={BASE - H - 20} width={X1 - X0 + 40} height={fromTop + 20} fill={COOKED} />}
        </g>
        <path d={body} fill="none" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
        <path d={`M${X0 + 8} ${BASE - 4} H${X1 - 8}`} stroke={GOLD} strokeWidth={10} strokeLinecap="round" opacity={crust} />
        {extra}
      </>
    );
  };

  // ---------- poisson mouillé : de la vapeur au lieu d'une croûte ----------
  if (mode === "dry") {
    return svg(
      <>
        {pan(true)}
        {fillet("fish-clip-dry", { fromBottom: 0, crust: 0 })}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={X0 + 30 + i * 52} cy={BASE + 8 + Math.sin(local / 6 + i) * 2} r={8 * (i % 2 ? 1 : pulse)} fill={WATER} stroke={C.ink} strokeWidth={4} />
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
        {label(400, 110, "Wet fish steams", 52, C.ink, "middle")}
        {label(400, 540, "Instead of searing", 44, C.coral, "middle")}
      </>,
    );
  }

  // ---------- poêle chaude : l'huile frémit et coule comme de l'eau ----------
  if (mode === "hot") {
    const TOP = 350; // surface de l'huile
    const drift = local * 2.2;
    const ripple = (y: number, amp: number, ph: number) => {
      let d = `M176 ${y}`;
      for (let x = 176; x <= 624; x += 16) d += ` L${x} ${y + Math.sin((x + drift) / 22 + ph) * amp}`;
      return d;
    };
    return svg(
      <>
        {pan(true, TOP)}
        {/* surface de l'huile qui ondule, puis reflets qui scintillent */}
        <path d={ripple(TOP, 3.5, 0)} fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
        <path d={ripple(TOP + 16, 2.5, 2)} fill="none" stroke={C.white} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
        <path d={ripple(TOP + 30, 2, 4)} fill="none" stroke={C.white} strokeWidth={4} strokeLinecap="round" opacity={0.5} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = 210 + ((i * 61 + local * 1.4) % 400);
          const tw = Math.max(0, Math.sin(local / 4 + i * 1.7));
          const y = TOP + 8 + (i % 3) * 12;
          return (
            <path
              key={i}
              d={`M${x} ${y - 9 * tw} L${x + 3 * tw} ${y - 3 * tw} L${x + 9 * tw} ${y} L${x + 3 * tw} ${y + 3 * tw} L${x} ${y + 9 * tw} L${x - 3 * tw} ${y + 3 * tw} L${x - 9 * tw} ${y} L${x - 3 * tw} ${y - 3 * tw} Z`}
              fill={C.white}
              stroke={C.ink}
              strokeWidth={2}
              opacity={0.9 * tw}
            />
          );
        })}
        {label(400, 110, "The oil shimmers", 52, C.ink, "middle")}
        {label(400, 540, "and flows like water", 44, C.coral, "middle")}
      </>,
    );
  }

  // ---------- le filet ne bouge pas : croûte dorée, chair opaque jusqu'à mi-hauteur ----------
  if (mode === "sear") {
    const climb = interpolate(local, [12, 110], [0.04, 0.5], { ...clamp, easing: ease });
    const crust = interpolate(local, [10, 60], [0.15, 1], clamp);
    const cookedH = climb * (H + 2);
    const half = BASE - 0.5 * (H + 2);
    return svg(
      <>
        {pan(true)}
        {fillet("fish-clip-sear", { fromBottom: cookedH, crust })}
        <path d={`M${X0 - 24} ${half} H${X1 + 24}`} stroke={C.ink} strokeWidth={5} strokeDasharray="12 10" strokeLinecap="round" opacity={0.7} />
        <path d={`M${X0 - 36} ${BASE - 8} V${BASE - cookedH + 6}`} stroke={C.coral} strokeWidth={8} strokeLinecap="round" />
        <path d={`M${X0 - 48} ${BASE - cookedH + 18} L${X0 - 36} ${BASE - cookedH + 4} L${X0 - 24} ${BASE - cookedH + 18}`} fill="none" stroke={C.coral} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
        {label(400, 110, "See-through to opaque white", 44, C.ink, "middle")}
        {label(400, 540, "Halfway up: ready to flip", 42, C.coral, "middle")}
      </>,
    );
  }

  // ---------- un seul retournement : le dessus est doré, la deuxième face finit ----------
  if (mode === "flip") {
    const p = interpolate(local, [8, 52], [0, 1], { ...clamp, easing: ease });
    const cy = BASE - H / 2;
    const lift = Math.sin(Math.PI * p) * 64;
    const sy = Math.cos(Math.PI * p);
    const second = interpolate(local, [64, 130], [0, H + 8], { ...clamp, easing: ease });
    const half = 0.5 * (H + 2);
    return svg(
      <>
        {pan(true)}
        <g transform={`translate(0 ${cy - lift}) scale(1 ${sy}) translate(0 ${-cy})`}>{fillet("fish-clip-flip", { fromBottom: half, fromTop: second, crust: 1 })}</g>
        {/* spatule : glisse sous le filet puis se retire */}
        {p < 1 && (
          <g opacity={1 - p * 0.9} transform={`translate(${-(1 - interpolate(local, [0, 10], [0, 1], clamp)) * 120} 0)`}>
            <rect x={X0 - 50} y={BASE + 4} width={140} height={10} rx={5} fill="#AEB6C4" stroke={C.ink} strokeWidth={5} />
            <path d={`M${X0 - 50} ${BASE + 9} H${X0 - 130}`} stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
          </g>
        )}
        {label(400, 110, "Flip just once", 52, C.ink, "middle")}
        {label(400, 540, "Golden brown on top", 44, GOLD, "middle")}
      </>,
    );
  }

  // ---------- cuit : opaque jusqu'au centre, la fourchette détache des lamelles ----------
  if (mode === "done") {
    const sep = interpolate(local, [34, 80], [0, 1], { ...clamp, easing: ease });
    const down = interpolate(local, [4, 34], [0, 1], { ...clamp, easing: ease });
    const forkY = -70 * (1 - down) - 46 * sep;
    const yTop = BASE - H; // surface du filet
    return svg(
      <>
        {pan(false)}
        <g transform={`translate(0 ${2 * BASE - H}) scale(1 -1)`}>{fillet("fish-clip-done", { fromBottom: H + 12, crust: 1 })}</g>
        {/* traits de lamelles dans la chair */}
        {[300, 350, 400, 450, 500].map((x, i) => (
          <path key={x} d={`M${x} ${yTop + 14} q${i % 2 ? -10 : 10} 22 0 44`} fill="none" stroke="#E3D7BC" strokeWidth={4} strokeLinecap="round" />
        ))}
        {/* la lamelle soulevée par la fourchette */}
        <g transform={`translate(0 ${forkY})`}>
          <path d={`M410 ${yTop + 2} q28 -30 84 -6 q-4 22 -38 26 q-34 2 -46 -20 Z`} fill={COOKED} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
          <path d={`M424 ${yTop - 8} q22 -6 44 4`} stroke="#E3D7BC" strokeWidth={4} fill="none" strokeLinecap="round" />
          {[430, 452, 474].map((x) => (
            <path key={x} d={`M${x} ${yTop + 22} v22`} stroke="#8D97A8" strokeWidth={6} strokeLinecap="round" />
          ))}
          <path d={`M426 ${yTop + 22} H480`} stroke="#8D97A8" strokeWidth={8} strokeLinecap="round" />
          <path d={`M453 ${yTop + 22} L610 ${yTop - 70}`} stroke="#8D97A8" strokeWidth={9} strokeLinecap="round" />
        </g>
        {label(400, 110, "Opaque all the way through", 46, C.ink, "middle")}
        {label(400, 540, "It flakes easily", 46, C.teal, "middle")}
      </>,
    );
  }

  // mode inconnu : la poêle seule
  return svg(<>{pan(false)}</>);
};
