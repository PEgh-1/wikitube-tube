// Schémas des bases de la cuisine (aucun texte dans le SVG : les titres viennent des annotations).
// Modes : "prep" (mise en place : les bols se rangent un à un à côté de la poêle, puis le feu s'allume),
// "claw" (planche vue de dessus : doigts à plat devant la lame = danger, puis doigts repliés, la lame glisse contre les phalanges),
// "season" (casserole : trois pincées de sel à trois moments de la cuisson, puis la cuillère qui goûte),
// "heat" (poêle de profil : feu trop fort, fumée ; on baisse le bouton, feu moyen, l'huile frémit),
// "crowd" (deux poêles vues de dessus : serrée = vapeur et morceaux gris, espacée = morceaux dorés).
import React from "react";
import { interpolate, Easing } from "remotion";
import { C } from "../../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.inOut(Easing.cubic);
const frac = (x: number) => ((x % 1) + 1) % 1;
const STEEL = "#C9CED6";
const WOOD = "#D9A05B";
const GREY = "#AEB4BD";
const BROWN = "#B9742F";
const SKIN = "#F2C9A5";

/** Pastille de verdict : coche teal (ok) ou croix corail. */
const Badge: React.FC<{ x: number; y: number; ok: boolean; opacity: number }> = ({ x, y, ok, opacity }) => (
  <g opacity={opacity}>
    <circle cx={x} cy={y} r={34} fill={ok ? C.teal : C.coral} stroke={C.ink} strokeWidth={7} />
    {ok ? (
      <path d={`M${x - 16} ${y} l12 12 l22 -24`} stroke={C.white} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d={`M${x - 14} ${y - 14} l28 28 M${x + 14} ${y - 14} l-28 28`} stroke={C.white} strokeWidth={8} fill="none" strokeLinecap="round" />
    )}
  </g>
);

/** Flammes sous une poêle : `n` langues centrées sur x, hauteur h. */
const Flames: React.FC<{ x: number; y: number; n: number; h: number; local: number; color: string }> = ({ x, y, n, h, local, color }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const fx = x + (i - (n - 1) / 2) * 44;
      const hh = h * (0.85 + 0.15 * Math.sin(local / 4 + i * 1.7));
      return <path key={i} d={`M${fx - 15} ${y} Q${fx - 20} ${y - hh * 0.5} ${fx} ${y - hh} Q${fx + 20} ${y - hh * 0.5} ${fx + 15} ${y} Z`} fill={color} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />;
    })}
  </>
);

/** Volutes qui montent (vapeur ou fumée). */
const Wisps: React.FC<{ xs: number[]; y: number; local: number; color: string; opacity: number; rise?: number }> = ({ xs, y, local, color, opacity, rise = 80 }) => (
  <>
    {xs.map((x, i) => {
      const k = frac(local / 46 + i / xs.length);
      return <path key={i} d={`M${x} ${y - k * rise} q14 -16 0 -32 q-14 -16 0 -32`} stroke={color} strokeWidth={6} fill="none" strokeLinecap="round" opacity={opacity * (1 - k)} />;
    })}
  </>
);

export const CookBasics: React.FC<{ mode: string; local: number; width?: number }> = ({ mode, local, width = 800 }) => {
  const svg = (children: React.ReactNode) => (
    <svg width={width} height={(width * 560) / 800} viewBox="0 0 800 560" style={{ display: "block" }}>
      {children}
    </svg>
  );

  // ---------- prise en griffe : planche vue de dessus ----------
  if (mode === "claw") {
    const curl = interpolate(local, [50, 85], [0, 1], { ...clamp, easing: ease });
    const cut = local > 90 ? Math.sin((local - 90) / 7) * 10 : 0;
    const tip = 372 - curl * 74; // bout des doigts : dépasse vers la lame, puis rentre
    const bladeX = 396 - curl * 24;
    return svg(
      <>
        {/* planche */}
        <rect x={110} y={120} width={580} height={360} rx={26} fill={WOOD} stroke={C.ink} strokeWidth={9} />
        {/* carotte + rondelles déjà coupées */}
        <rect x={150} y={270} width={250 - curl * 24} height={60} rx={30} fill={C.coral} stroke={C.ink} strokeWidth={7} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={470 + i * 62} cy={300 + (i % 2) * 16} r={27} fill={C.coral} stroke={C.ink} strokeWidth={6} opacity={interpolate(local, [96 + i * 16, 108 + i * 16], [0, 1], clamp)} />
        ))}
        {/* main : dos + quatre doigts */}
        <rect x={150} y={196} width={130} height={208} rx={54} fill={SKIN} stroke={C.ink} strokeWidth={7} />
        {[0, 1, 2, 3].map((i) => {
          const y = 214 + i * 46;
          return (
            <g key={i}>
              <rect x={236} y={y} width={tip - 236 + (i === 1 || i === 2 ? 8 : 0)} height={38} rx={19} fill={SKIN} stroke={C.ink} strokeWidth={7} />
              {/* phalange repliée : bourrelet en avant du bout du doigt */}
              <circle cx={338} cy={y + 19} r={21} fill={SKIN} stroke={C.ink} strokeWidth={7} opacity={curl} />
            </g>
          );
        })}
        {/* zone de danger : bouts de doigts sous la lame */}
        <rect x={352} y={206} width={40} height={188} rx={14} fill="none" stroke={C.coral} strokeWidth={7} strokeDasharray="14 10" opacity={(1 - curl) * interpolate(local, [14, 30], [0, 1], clamp)} />
        {/* couteau : lame vue du dessus (trait épais), manche vers le bas */}
        <g transform={`translate(${bladeX} ${cut})`}>
          <rect x={-7} y={150} width={14} height={236} rx={7} fill={STEEL} stroke={C.ink} strokeWidth={6} />
          <rect x={-13} y={386} width={26} height={110} rx={12} fill={C.ink} />
        </g>
        <Badge x={610} y={190} ok={false} opacity={(1 - curl) * interpolate(local, [14, 30], [0, 1], clamp)} />
        <Badge x={610} y={190} ok opacity={curl} />
      </>,
    );
  }

  // ---------- assaisonner au fur et à mesure ----------
  if (mode === "season") {
    const stages = [18, 58, 98];
    const prog = interpolate(local, [8, 120], [0, 1], clamp);
    const taste = interpolate(local, [122, 150], [0, 1], { ...clamp, easing: ease });
    return svg(
      <>
        {/* casserole */}
        <path d="M250 250 V400 Q250 440 290 440 H510 Q550 440 550 400 V250 Z" fill={C.white} stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
        <path d="M254 290 H546 V400 Q546 436 510 436 H290 Q254 436 254 400 Z" fill={C.sun} opacity={0.4 + prog * 0.5} />
        <path d="M250 270 H170 M550 270 H630" stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
        <Flames x={400} y={486} n={4} h={30} local={local} color={C.teal} />
        <Wisps xs={[340, 400, 460]} y={236} local={local} color={C.teal} opacity={prog * 0.8} rise={50} />
        {/* trois pincées : grains qui tombent */}
        {stages.map((s, i) => {
          const k = interpolate(local, [s, s + 22], [0, 1], clamp);
          const x = 330 + i * 70;
          return (
            <g key={i} opacity={k > 0 && k < 1 ? 1 : 0}>
              {[0, 1, 2, 3].map((j) => (
                <circle key={j} cx={x + (j - 1.5) * 12} cy={130 + k * 150 + (j % 2) * 16} r={5} fill={C.white} stroke={C.ink} strokeWidth={3} />
              ))}
            </g>
          );
        })}
        {/* frise du temps de cuisson avec trois repères */}
        <path d="M150 524 H650" stroke={C.ink} strokeWidth={8} strokeLinecap="round" opacity={0.25} />
        <path d={`M150 524 H${150 + prog * 500}`} stroke={C.ink} strokeWidth={8} strokeLinecap="round" />
        {stages.map((s, i) => (
          <circle key={i} cx={150 + ((s + 10 - 8) / 112) * 500} cy={524} r={16} fill={local >= s + 10 ? C.teal : C.white} stroke={C.ink} strokeWidth={6} />
        ))}
        {/* cuillère qui goûte */}
        <g transform={`translate(${640 - taste * 150} ${150 + taste * 90}) rotate(${-35 + taste * 10})`} opacity={interpolate(local, [116, 126], [0, 1], clamp)}>
          <path d="M0 0 L90 -70" stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
          <ellipse cx={-14} cy={10} rx={30} ry={20} fill={STEEL} stroke={C.ink} strokeWidth={7} transform="rotate(-38 -14 10)" />
        </g>
      </>,
    );
  }

  // ---------- régler le feu ----------
  if (mode === "heat") {
    const down = interpolate(local, [50, 85], [0, 1], { ...clamp, easing: ease });
    const h = 96 - down * 52;
    const shimmer = interpolate(local, [85, 105], [0, 1], clamp);
    return svg(
      <>
        {/* poêle de profil */}
        <path d="M200 300 Q206 360 250 360 H550 Q594 360 600 300 Z" fill={C.ink} stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
        <path d="M600 312 H740" stroke={C.ink} strokeWidth={18} strokeLinecap="round" />
        {/* film d'huile */}
        <path d={`M222 300 ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `q22 ${-6 * shimmer * Math.sin(local / 5 + i)} 44 0`).join(" ")}`} stroke={C.sun} strokeWidth={9} fill="none" strokeLinecap="round" />
        {/* fumée quand c'est trop fort */}
        <Wisps xs={[300, 400, 500]} y={280} local={local} color={C.muted} opacity={1 - down} rise={110} />
        {/* brûleur + flammes */}
        <path d="M250 470 H550" stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
        <Flames x={400} y={462} n={6} h={h} local={local} color={down > 0.5 ? C.teal : C.coral} />
        {/* bouton du gaz : l'aiguille passe de « fort » à « moyen » */}
        <circle cx={130} cy={440} r={50} fill={C.white} stroke={C.ink} strokeWidth={9} />
        <path d="M130 440 V402" stroke={down > 0.5 ? C.teal : C.coral} strokeWidth={12} strokeLinecap="round" transform={`rotate(${120 - down * 120} 130 440)`} />
        <circle cx={130} cy={440} r={9} fill={C.ink} />
        <Badge x={690} y={190} ok={false} opacity={(1 - down) * interpolate(local, [10, 24], [0, 1], clamp)} />
        <Badge x={690} y={190} ok opacity={shimmer} />
      </>,
    );
  }

  // ---------- poêle trop pleine / poêle espacée ----------
  if (mode === "crowd") {
    const left = interpolate(local, [6, 30], [0, 1], { ...clamp, easing: ease });
    const right = interpolate(local, [60, 84], [0, 1], { ...clamp, easing: ease });
    const brown = interpolate(local, [90, 130], [0, 1], clamp);
    const crowded: [number, number][] = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) crowded.push([146 + c * 40 + (r % 2) * 8, 238 + r * 40]);
    const spaced: [number, number][] = [[540, 250], [620, 240], [505, 320], [585, 312], [660, 316], [548, 384], [628, 388]];
    const pan = (cx: number, handle: number) => (
      <>
        <path d={`M${cx} 440 V${handle}`} stroke={C.ink} strokeWidth={22} strokeLinecap="round" />
        <circle cx={cx} cy={300} r={132} fill={C.ink} />
        <circle cx={cx} cy={300} r={112} fill="#3A4A63" />
      </>
    );
    return svg(
      <>
        {/* séparation */}
        <path d="M400 110 V500" stroke={C.ink} strokeWidth={6} strokeLinecap="round" strokeDasharray="4 18" opacity={0.4} />
        {/* poêle serrée */}
        {pan(210, 540)}
        {crowded.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={23} fill={GREY} stroke={C.ink} strokeWidth={5} opacity={left} />
        ))}
        <Wisps xs={[150, 210, 270]} y={190} local={local} color={C.white} opacity={left} rise={70} />
        <Wisps xs={[180, 240]} y={300} local={local + 20} color={C.white} opacity={left} rise={70} />
        <Badge x={330} y={150} ok={false} opacity={interpolate(local, [30, 44], [0, 1], clamp)} />
        {/* poêle espacée */}
        {pan(585, 540)}
        {spaced.map(([x, y], i) => (
          <g key={i} opacity={right}>
            <circle cx={x} cy={y} r={26} fill={GREY} stroke={C.ink} strokeWidth={5} />
            <circle cx={x} cy={y} r={26} fill={BROWN} stroke={C.ink} strokeWidth={5} opacity={brown} />
          </g>
        ))}
        <Badge x={705} y={150} ok opacity={interpolate(local, [118, 132], [0, 1], clamp)} />
      </>,
    );
  }

  // ---------- mise en place (mode par défaut : "prep") ----------
  const bowls = [
    { x: 130, fill: C.coral },
    { x: 240, fill: C.teal },
    { x: 350, fill: C.sun },
    { x: 460, fill: C.white },
  ];
  const fire = interpolate(local, [92, 112], [0, 1], { ...clamp, easing: ease });
  return svg(
    <>
      {/* plan de travail */}
      <path d="M60 430 H740" stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
      {/* bols qui se rangent un à un */}
      {bowls.map((b, i) => {
        const k = interpolate(local, [8 + i * 18, 26 + i * 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <g key={i} transform={`translate(0 ${(1 - k) * -150})`} opacity={k}>
            <ellipse cx={b.x} cy={370} rx={36} ry={16} fill={b.fill} stroke={C.ink} strokeWidth={6} />
            <path d={`M${b.x - 44} 372 Q${b.x - 40} 424 ${b.x} 424 Q${b.x + 40} 424 ${b.x + 44} 372 Z`} fill={C.white} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
          </g>
        );
      })}
      {/* poêle sur le feu, allumé seulement une fois tout prêt */}
      <path d="M540 372 Q544 414 574 414 H676 Q706 414 710 372 Z" fill={C.ink} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
      <path d="M540 380 H470" stroke={C.ink} strokeWidth={14} strokeLinecap="round" transform="rotate(-14 540 380)" />
      <path d="M560 500 H690" stroke={C.ink} strokeWidth={10} strokeLinecap="round" />
      <g opacity={fire}>
        <Flames x={625} y={494} n={3} h={40 * fire + 6} local={local} color={C.teal} />
      </g>
      <Badge x={625} y={250} ok opacity={fire} />
    </>,
  );
};
