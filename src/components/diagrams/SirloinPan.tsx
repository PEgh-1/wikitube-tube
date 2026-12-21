// Schéma en coupe : le faux-filet (sirloin) dans la poêle en fonte, puis sur la planche.
// Modes : "dry" (steak mouillé : de la vapeur sous la viande au lieu d'une croûte), "hot" (poêle seule : l'huile frémit, premières volutes de fumée),
// "sear" (le steak ne bouge pas, la croûte brune s'épaissit puis le steak se décolle), "baste" (la cuillère arrose le steak de beurre fondu),
// "temp" (la sonde entre de côté dans la partie la plus épaisse, 145 °F), "rest" (sur la planche : la température monte un peu, le jus se répartit),
// "slice" (vue de dessus : on tranche en travers des fibres, les fibres deviennent courtes).
// Aucun texte sur le trajet d'un objet animé ; les légendes ne disent que ce que dit le script ; rien sous y = 500 (les flammes finissent à y = 440).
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
const RAWM = "#D9777A"; // viande crue : rouge rosé
const PINK = "#E7A0A0"; // cœur rosé
const CRUST = "#7A4A2B"; // croûte brune
const FAT = "#F4E7C4"; // bande de gras
const GOLD = "#C98A3A";
const OIL = "#F3DC94";
const WATER = "#8FD0E8";
const BOARD = "#C79A62";
const BUTTER = "#FFD966";

const X0 = 230; // bord gauche du steak
const X1 = 570; // bord droit (côté du gras)
const BASE = 372; // dessous du steak posé dans la poêle
const H = 92; // épaisseur du steak (épais)
const UP = -30; // toute la scène « poêle » est remontée de 30 px pour laisser la place aux légendes

export const SirloinPan: React.FC<{ mode: string; local: number; width?: number }> = ({ mode, local, width = 800 }) => {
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

  /** La poêle en fonte en coupe : parois épaisses, poignée avec son trou, huile au fond et, si besoin, les flammes. */
  const pan = (flame: boolean, oilTop = BASE) => (
    <>
      <rect x={176} y={oilTop} width={448} height={391 - oilTop} fill={OIL} />
      <path d="M168 326 V374 Q168 400 200 400 H600 Q632 400 632 374 V326" fill="none" stroke={C.ink} strokeWidth={14} strokeLinejoin="round" />
      <path d="M632 352 H754" stroke={C.ink} strokeWidth={22} strokeLinecap="round" />
      <circle cx={738} cy={352} r={4} fill={C.paper} />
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

  /** Contour du steak, dessous à plat. */
  const body = `M${X0} ${BASE} Q${X0 - 8} ${BASE - H + 14} ${X0 + 50} ${BASE - H + 6} Q400 ${BASE - H - 12} ${X1 - 40} ${BASE - H + 8} Q${X1 + 8} ${BASE - H + 20} ${X1} ${BASE} Z`;

  /** Le steak : chair rouge, bande de gras à droite, croûte brune dessous (`crust` : épaisseur 0 à 1) et, si `topCrust`, dessus. */
  const steak = (id: string, opts: { crust: number; topCrust?: boolean; pink?: boolean; extra?: React.ReactNode }) => {
    const { crust, topCrust = false, pink = false, extra } = opts;
    return (
      <>
        <defs>
          <clipPath id={id}>
            <path d={body} />
          </clipPath>
        </defs>
        <path d={body} fill={pink ? PINK : RAWM} />
        <g clipPath={`url(#${id})`}>
          <rect x={X1 - 34} y={BASE - H - 20} width={60} height={H + 40} fill={FAT} />
          <rect x={X0 - 10} y={BASE - 18 * crust} width={X1 - X0 + 20} height={18 * crust + 6} fill={CRUST} />
          {topCrust && <rect x={X0 - 10} y={BASE - H - 20} width={X1 - X0 + 20} height={20 + 14 * crust} fill={CRUST} />}
        </g>
        <path d={`M${X1 - 34} ${BASE - H + 10} V${BASE - 4}`} stroke={C.ink} strokeWidth={4} opacity={0.55} />
        <path d={body} fill="none" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
        {extra}
      </>
    );
  };

  // ---------- steak mouillé : de la vapeur au lieu d'une croûte ----------
  if (mode === "dry") {
    return svg(
      <>
        <g transform={`translate(0 ${UP})`}>
          {pan(true)}
          {steak("sirloin-clip-dry", { crust: 0 })}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={X0 + 30 + i * 56} cy={BASE + 8 + Math.sin(local / 6 + i) * 2} r={8 * (i % 2 ? 1 : pulse)} fill={WATER} stroke={C.ink} strokeWidth={4} />
          ))}
          {[196, 604].map((x, i) =>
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
        </g>
        {label(400, 100, "Water turns to steam", 52, C.ink, "middle")}
        {label(400, 500, "Steamed meat turns grey", 44, C.coral, "middle")}
      </>,
    );
  }

  // ---------- poêle chaude : l'huile frémit, les premières volutes de fumée montent ----------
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
        <g transform={`translate(0 ${UP})`}>
          {pan(true, TOP)}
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
          {/* premières volutes de fumée, discrètes, au-dessus de l'huile */}
          {[0, 1, 2].map((i) => {
            const k = frac(local / 60 + i / 3);
            return (
              <path
                key={i}
                d={`M${330 + i * 70} ${322 - k * 90} q-14 -14 0 -28 q14 -14 0 -28`}
                fill="none"
                stroke={C.muted}
                strokeWidth={7}
                strokeLinecap="round"
                opacity={Math.sin(Math.PI * k) * 0.8}
              />
            );
          })}
        </g>
        {label(400, 100, "The oil shimmers", 52, C.ink, "middle")}
        {label(400, 500, "Wisps of smoke rise", 44, C.coral, "middle")}
      </>,
    );
  }

  // ---------- le steak ne bouge pas : la croûte brune se forme, puis il se décolle ----------
  if (mode === "sear") {
    const crust = interpolate(local, [8, 70], [0.1, 1], clamp);
    const lift = interpolate(local, [78, 104], [0, 14], { ...clamp, easing: ease });
    return svg(
      <>
        <g transform={`translate(0 ${UP})`}>
          {pan(true)}
          {/* bulles qui grésillent autour du steak */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const k = frac(local / 26 + i / 6);
            const x = i < 3 ? X0 - 26 - i * 10 : X1 + 14 + (i - 3) * 12;
            return <circle key={i} cx={x} cy={BASE - 4 - k * 26} r={5 * (1 - k * 0.5)} fill={C.white} stroke={C.ink} strokeWidth={3} opacity={1 - k * 0.6} />;
          })}
          <g transform={`translate(0 ${-lift})`}>{steak("sirloin-clip-sear", { crust })}</g>
        </g>
        {label(400, 100, "A deep brown crust forms", 48, C.ink, "middle")}
        {label(400, 500, "It lifts easily from the pan", 42, GOLD, "middle")}
      </>,
    );
  }

  // ---------- la cuillère arrose le steak de beurre fondu ----------
  if (mode === "baste") {
    const p = interpolate(local, [6, 60], [0, 1], { ...clamp, easing: ease });
    const sx = 580 - p * 110; // la cuillère glisse du fond de la poêle jusqu'au-dessus du steak
    const sy = 330 - p * 98;
    const tilt = interpolate(local, [60, 84], [0, 18], { ...clamp, easing: ease });
    const pouring = local > 64;
    const top = BASE - H; // dessus du steak
    return svg(
      <>
        <g transform={`translate(0 ${UP})`}>
          {pan(true, 352)}
          <rect x={176} y={352} width={448} height={20} fill={BUTTER} opacity={0.75} />
          {steak("sirloin-clip-baste", { crust: 1, topCrust: true })}
          {/* filet de beurre fondu et gouttes qui tombent sur le steak */}
          {pouring && (
            <>
              <path d={`M${sx - 46} ${sy + 12} Q${sx - 58} ${(sy + top) / 2} ${sx - 56} ${top + 2}`} fill="none" stroke={BUTTER} strokeWidth={9} strokeLinecap="round" />
              {[0, 1].map((i) => {
                const k = frac((local - 64) / 20 + i / 2);
                return <ellipse key={i} cx={sx - 90 + i * 150} cy={top - 6 - (1 - k) * 4} rx={9} ry={4} fill={BUTTER} stroke={C.ink} strokeWidth={2.5} opacity={1 - k} />;
              })}
            </>
          )}
          {/* cuillère : manche vers la droite, cuilleron incliné */}
          <g transform={`translate(${sx} ${sy}) rotate(${-tilt})`}>
            <path d="M0 0 L100 -34" stroke="#AEB6C4" strokeWidth={13} strokeLinecap="round" />
            <ellipse cx={-4} cy={6} rx={46} ry={20} fill="#AEB6C4" stroke={C.ink} strokeWidth={6} />
            <ellipse cx={-4} cy={2} rx={34} ry={11} fill={BUTTER} />
          </g>
        </g>
        {label(400, 100, "Spoon the butter over", 52, C.ink, "middle")}
        {label(400, 500, "Basting adds flavor", 44, C.coral, "middle")}
      </>,
    );
  }

  // ---------- la sonde entre de côté dans la partie la plus épaisse ----------
  if (mode === "temp") {
    const p = interpolate(local, [4, 36], [0, 1], { ...clamp, easing: ease });
    const tipX = 720 - p * 300; // la pointe avance de la droite vers le centre
    const y = BASE - H / 2;
    const read = Math.round(interpolate(local, [30, 70], [70, 145], clamp));
    return svg(
      <>
        <g transform={`translate(0 ${UP})`}>
          {pan(false)}
          {steak("sirloin-clip-temp", { crust: 1, topCrust: true, pink: false })}
          {/* sonde : tige fine puis boîtier */}
          <path d={`M${tipX} ${y} H${tipX + 190}`} stroke="#8D97A8" strokeWidth={8} strokeLinecap="round" />
          <rect x={tipX + 180} y={y - 30} width={96} height={60} rx={12} fill={C.paper} stroke={C.ink} strokeWidth={6} />
          <text x={tipX + 228} y={y + 12} fontFamily={HAND} fontWeight={700} fontSize={36} fill={C.ink} textAnchor="middle">
            {read}°F
          </text>
        </g>
        {label(400, 100, "Tip in the thickest part", 50, C.ink, "middle")}
        {label(400, 500, "145°F / 63°C", 48, C.teal, "middle")}
      </>,
    );
  }

  // ---------- sur la planche : la température monte un peu, le jus se répartit ----------
  if (mode === "rest") {
    const settle = interpolate(local, [10, 100], [0, 1], { ...clamp, easing: ease });
    // gouttes de jus : elles partent près des bords du steak et reviennent vers le centre
    const drops = [
      [262, 350], [300, 296], [346, 356], [394, 294], [446, 354], [494, 298], [536, 350], [350, 322], [450, 322],
    ];
    const cx0 = (X0 + X1) / 2;
    const cy0 = BASE - H / 2;
    return svg(
      <>
        <rect x={150} y={332} width={500} height={34} rx={10} fill={BOARD} stroke={C.ink} strokeWidth={7} />
        <g transform={`translate(0 ${332 - BASE})`}>
          <defs>
            <clipPath id="sirloin-clip-rest">
              <path d={body} />
            </clipPath>
          </defs>
          <path d={body} fill={CRUST} />
          <g clipPath="url(#sirloin-clip-rest)">
            <rect x={X1 - 34} y={BASE - H - 20} width={60} height={H + 40} fill={FAT} />
          </g>
          <path d={body} fill="none" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
          {drops.map(([x, y], i) => (
            <circle key={i} cx={x + (cx0 - x) * settle * 0.8} cy={y + (cy0 - y) * settle * 0.8} r={7} fill={RAWM} stroke={C.ink} strokeWidth={3} />
          ))}
        </g>
        {/* chaleur légère qui monte : la température continue de monter un peu */}
        {[310, 400, 490].map((x, i) => {
          const k = frac(local / 70 + i / 3);
          return <path key={x} d={`M${x} ${226 - k * 30} q-14 -14 0 -28 q14 -14 0 -28`} fill="none" stroke={C.coral} strokeWidth={7} strokeLinecap="round" opacity={Math.sin(Math.PI * k) * 0.8} />;
        })}
        {label(400, 100, "The juices settle back", 50, C.ink, "middle")}
        {label(400, 500, "The temperature keeps rising a little", 40, C.coral, "middle")}
      </>,
    );
  }

  // ---------- vue de dessus : on tranche en travers des fibres, les fibres deviennent courtes ----------
  if (mode === "slice") {
    const T = 6; // début de la coupe
    const n = 7; // nombre de tranches
    const x0 = 190;
    const w = 54; // largeur d'une tranche
    const sweep = interpolate(local, [T, T + 84], [0, 1], clamp) * n; // tranches déjà coupées (fractionnaire)
    const bladeX = x0 + sweep * w;
    const slices = [];
    for (let i = 0; i < n; i++) {
      const cut = Math.min(1, Math.max(0, sweep - i));
      const dx = cut * (10 + (n - i) * 2) + (cut > 0 ? 6 : 0);
      slices.push(
        <g key={i} transform={`translate(${dx} 0)`}>
          <rect x={x0 + i * w} y={200} width={w - 2} height={200} rx={6} fill={RAWM} stroke={C.ink} strokeWidth={5} />
          {[228, 252, 276, 300, 324, 348, 372].map((y) => (
            <path key={y} d={`M${x0 + i * w + 6} ${y} H${x0 + i * w + w - 8}`} stroke={CRUST} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
          ))}
        </g>,
      );
    }
    const lastX = x0 + n * w;
    return svg(
      <>
        {/* planche */}
        <rect x={120} y={170} width={620} height={260} rx={16} fill={BOARD} stroke={C.ink} strokeWidth={7} opacity={0.55} />
        {slices}
        {/* le reste du steak, non coupé : la bande de gras */}
        <rect x={lastX + 30} y={200} width={34} height={200} rx={6} fill={FAT} stroke={C.ink} strokeWidth={5} />
        {/* couteau : la lame descend au-dessus du steak et avance vers la droite */}
        {sweep < n && (
          <g transform={`translate(${bladeX} 0)`}>
            <path d="M0 160 V440" stroke="#AEB6C4" strokeWidth={14} strokeLinecap="round" />
            <path d="M0 160 V440" stroke={C.ink} strokeWidth={4} strokeLinecap="round" opacity={0.45} />
            <rect x={-12} y={140} width={24} height={34} rx={8} fill={C.ink} />
          </g>
        )}
        {label(400, 100, "Slice across the grain", 52, C.ink, "middle")}
        {label(400, 500, "Every bite is tender", 46, C.teal, "middle")}
      </>,
    );
  }

  // mode inconnu : la poêle seule
  return svg(<>{pan(false)}</>);
};
