import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadM } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadI } from "@remotion/google-fonts/Inter";

export const { fontFamily: HF } = loadM("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: BF } = loadI("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });

export const C = {
  bg: "#0B0C10",
  g: "#D4AF37",
  gb: "#F3DA82",
  gd: "#9D7B1D",
  tx: "#F5F5F7",
  mu: "#A1A7B5",
  r: "#EF6B6B",
  a: "#F0A84B",
  gn: "#34D399",
};

export const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const GT: React.CSSProperties = {
  backgroundImage: `linear-gradient(135deg,${C.gb},${C.g} 52%,${C.gd})`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: C.g,
};

export const sp = (f: number, fps: number, d = 0, dg = 22, sf = 230) =>
  spring({ frame: Math.max(0, f - d), fps, config: { damping: dg, stiffness: sf } });

export const ei = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { ...CL, easing: Easing.out(Easing.cubic) });

export const ab = (x: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...x });
export const fx = (dir: "row" | "column", gap = 0, extra?: React.CSSProperties): React.CSSProperties =>
  ({ display: "flex", flexDirection: dir, alignItems: "center", gap, ...extra });
export const ts = (ff: string, s: number, w: number, c: string, x?: React.CSSProperties): React.CSSProperties =>
  ({ fontFamily: ff, fontSize: s, fontWeight: w, color: c, ...x });

// Background minimalis: obsidian + grid tipis + glow adaptif
export const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const pan = (f * 0.7) % 80;
  const dx = Math.sin(f / 70) * 35;
  const dy = Math.cos(f / 85) * 30;
  const isSpike = f >= 195 && f < 510;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      <div
        style={ab({
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(212,175,55,.038) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.038) 1px,transparent 1px)",
          backgroundSize: "80px 80px",
          backgroundPosition: `${-pan}px 0px`,
        })}
      />
      <div
        style={ab({
          width: 780,
          height: 780,
          borderRadius: "50%",
          top: 320 + dy,
          left: 140 + dx,
          background: isSpike
            ? "radial-gradient(circle,rgba(239,107,107,.14),transparent 72%)"
            : "radial-gradient(circle,rgba(212,175,55,.13),transparent 72%)",
        })}
      />
      <div style={ab({ top: 0, left: 0, right: 0, height: 6, backgroundColor: "rgba(255,255,255,.07)" })}>
        <div
          style={{
            height: "100%",
            width: `${interpolate(f, [0, D], [0, 100], CL)}%`,
            background: `linear-gradient(90deg,${C.gd},${C.g},${C.gb})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// Area aman TikTok tetap dipertahankan
export const Box: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => (
  <AbsoluteFill
    style={fx("column", 0, { padding: "210px 150px 330px 84px", justifyContent: "center", opacity: o })}
  >
    {children}
  </AbsoluteFill>
);

// Header statis minimalis (aman dari panah back & ikon kanan TikTok)
export const TopHud: React.FC = () => {
  const f = useCurrentFrame();
  const mode =
    f < 195 ? "NFP • CPI • PPI • FOMC" : f < 510 ? "VOLATILITAS EKSTREM" : f < 1050 ? "REBATE TRAP" : "AETHER ENGINE";
  const col = f >= 195 && f < 510 ? C.r : C.g;

  return (
    <div
      style={ab({
        top: 112,
        left: 84,
        right: 150,
        ...fx("row", 0, { justifyContent: "space-between" }),
        borderBottom: "1px solid rgba(255,255,255,.12)",
        paddingBottom: 14,
      })}
    >
      <div style={fx("row", 10)}>
        <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: col }} />
        <span style={ts(HF, 22, 800, C.tx, { letterSpacing: 1.5 })}>XAUUSD</span>
      </div>
      <span style={ts(BF, 19, 700, col, { letterSpacing: 2 })}>{mode}</span>
    </div>
  );
};

// Subtitle polos tanpa kotak (sinkron 1860 frame / 62 detik @ 30fps)
const SUBS: readonly (readonly [number, number, string])[] = [
  [0, 140, "Kenapa IB hobi teriak gas news NFP, CPI, PPI, FOMC?"],
  [140, 340, "Spread melebar, slippage gila, candle naik-turun."],
  [340, 510, "Lot gede pas news = bahaya buat trader."],
  [510, 790, "Buat IB? Biru atau merah, rebate tetap jalan."],
  [790, 1050, "Semakin sering overtrade, semakin tebal komisi."],
  [1050, 1320, "Bukan ikut ramean — jaga aturan & risiko."],
  [1320, 1580, "Aether Engine: aturan jelas, hard SL, tanpa emosi."],
  [1580, 1850, "Tetap berisiko tinggi. Cek detail di link bio."],
];

export const Subs: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const row = SUBS.find(([a, b]) => f >= a && f < b);
  if (!row) return null;
  const [a, b, txt] = row;
  const p = sp(f, fps, a, 20, 260);
  const out = interpolate(f, [b - 10, b], [1, 0], CL);

  return (
    <div
      style={ab({
        bottom: 220,
        left: 84,
        right: 150,
        textAlign: "center",
        opacity: p * out,
        transform: `translateY(${(1 - p) * 16}px)`,
      })}
    >
      <span
        style={{
          ...ts(HF, 34, 700, C.tx, { lineHeight: 1.25 }),
          textShadow: "0 4px 24px rgba(0,0,0,.92)",
        }}
      >
        {txt}
      </span>
    </div>
  );
};

// Scene 1: Hook News Badges mengambang
export const S1: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tags = ["NFP", "CPI", "PPI", "FOMC"];

  return (
    <Box o={interpolate(f, [180, 195], [1, 0], CL)}>
      <div style={ts(BF, 26, 700, C.mu, { letterSpacing: 3, marginBottom: 18 })}>IB &quot;GAS NEWS&quot;</div>
      <div style={{ ...ts(HF, 66, 800, C.tx, { lineHeight: 1.08, marginBottom: 44 }), ...GT }}>
        KENAPA SELALU
        <br />
        DISURUH ENTRY?
      </div>
      <div style={fx("row", 16, { flexWrap: "wrap", justifyContent: "center" })}>
        {tags.map((t, i) => {
          const p = sp(f, fps, 28 + i * 16, 18, 280);
          return (
            <div
              key={t}
              style={{
                padding: "16px 30px",
                borderRadius: 999,
                border: `1.5px solid ${C.g}`,
                ...ts(HF, 32, 800, C.gb),
                opacity: p,
                transform: `scale(${0.82 + 0.18 * p})`,
              }}
            >
              {t}
            </div>
          );
        })}
      </div>
    </Box>
  );
};

// Scene 2: Spike news & spread melebar (SVG polos tanpa card)
export const S2: React.FC = () => {
  const f = useCurrentFrame();
  const prog = ei(f, 10, 130, 0, 100);
  const spread = ei(f, 50, 200, 12, 92);

  return (
    <Box o={interpolate(f, [300, 315], [1, 0], CL)}>
      <div style={ts(BF, 24, 700, C.r, { letterSpacing: 3, marginBottom: 16 })}>SPREAD &amp; SLIPPAGE</div>
      <div style={ts(HF, 56, 800, C.tx, { lineHeight: 1.12, marginBottom: 32 })}>
        Candle meledak,
        <br />
        <span style={{ color: C.r }}>eksekusi meleset.</span>
      </div>
      <svg width="100%" viewBox="0 0 740 420" style={{ overflow: "visible" }}>
        <rect x={0} y={210 - spread} width={740} height={spread * 2} fill="rgba(239,107,107,.12)" />
        <line x1={0} y1={210 - spread} x2={740} y2={210 - spread} stroke={C.r} strokeWidth={2.5} strokeDasharray="10 8" />
        <line x1={0} y1={210 + spread} x2={740} y2={210 + spread} stroke={C.r} strokeWidth={2.5} strokeDasharray="10 8" />
        <path
          d="M20 230 L120 215 L210 245 L300 65 L370 365 L455 110 L540 320 L630 165 L720 265"
          fill="none"
          stroke={C.gb}
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 - prog}
        />
      </svg>
    </Box>
  );
};

// Scene 3: Rebate meter IB (minimalis)
export const S3: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = sp(f, fps, 10, 20, 220);
  const rebate = Math.round(ei(f, 20, 490, 120, 4850));

  return (
    <Box o={interpolate(f, [518, 540], [1, 0], CL)}>
      <div style={ts(BF, 24, 700, C.mu, { letterSpacing: 3, marginBottom: 14 })}>KOMISI IB (REBATE)</div>
      <div style={{ ...ts(HF, 108, 800, C.g, { letterSpacing: 1 }), ...GT }}>+${rebate}</div>
      <div style={ts(BF, 34, 600, C.tx, { marginTop: 18, opacity: p })}>
        Biru atau merah, <span style={{ color: C.gb }}>lot tetap dihitung.</span>
      </div>
    </Box>
  );
};

// Scene 4: Penutup Aether Engine minimalis + logo
export const S4: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = sp(f, fps, 0, 20, 240);
  const lg = sp(f, fps, 70, 20, 240);

  return (
    <Box o={interpolate(f, [780, 810], [1, 0], CL)}>
      <Img
        src={staticFile("logo.png")}
        style={{
          width: 240,
          height: 175,
          objectFit: "contain",
          marginBottom: 28,
          opacity: lg,
          transform: `scale(${0.92 + 0.08 * lg})`,
          filter: "drop-shadow(0 12px 30px rgba(212,175,55,.3))",
        }}
      />
      <div style={{ ...ts(HF, 60, 800, C.tx, { lineHeight: 1.12, opacity: p }) }}>
        Bukan ikut ramean.
        <br />
        <span style={GT}>Aturan &amp; Hard SL.</span>
      </div>
      <div style={ts(BF, 28, 600, C.mu, { marginTop: 34, letterSpacing: 2 })}>CEK DETAIL DI LINK BIO</div>
    </Box>
  );
};
