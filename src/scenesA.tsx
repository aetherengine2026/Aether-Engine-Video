import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadM } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadI } from "@remotion/google-fonts/Inter";

export const { fontFamily: HF } = loadM("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: BF } = loadI("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });

export const C = {
  bg: "#090A0E",
  surface: "rgba(18,20,28,0.94)",
  surface2: "rgba(12,14,20,0.92)",
  gold: "#D4AF37",
  goldBright: "#F3DA82",
  goldDark: "#9D7B1D",
  text: "#F5F5F7",
  muted: "#A1A7B5",
  red: "#EF6B6B",
  redBg: "rgba(239,107,107,0.16)",
  redBd: "rgba(239,107,107,0.55)",
  amber: "#F0A84B",
  green: "#34D399",
};

export const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const GOLD_TEXT: React.CSSProperties = {
  backgroundImage: `linear-gradient(135deg,${C.goldBright},${C.gold} 52%,${C.goldDark})`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: C.gold,
};

const sp = (f: number, fps: number, d = 0, dg = 17, sf = 320) =>
  spring({ frame: Math.max(0, f - d), fps, config: { damping: dg, stiffness: sf } });

const ei = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { ...CL, easing: Easing.out(Easing.cubic) });

const ab = (x: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...x });
const fx = (dir: "row" | "column", gap = 0, extra?: React.CSSProperties): React.CSSProperties =>
  ({ display: "flex", flexDirection: dir, alignItems: "center", gap, ...extra });
const ts = (ff: string, s: number, w: number, c: string, x?: React.CSSProperties): React.CSSProperties =>
  ({ fontFamily: ff, fontSize: s, fontWeight: w, color: c, ...x });

// Latar kinetik obsidian + radar grid + pulse bar
export const KineticBg: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const drift = (f * 2.2) % 96;
  const isDanger = (f >= 270 && f < 690) || (f >= 960 && f < 1440);
  const pulse = 0.5 + 0.5 * Math.sin(f / 7);

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      <div
        style={ab({
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(212,175,55,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.055) 1px,transparent 1px)",
          backgroundSize: "96px 96px",
          transform: `translate3d(${-drift}px, ${Math.sin(f / 35) * 18}px, 0)`,
        })}
      />
      <div
        style={ab({
          width: 920,
          height: 920,
          borderRadius: "50%",
          top: 260,
          left: 80,
          opacity: 0.14 + pulse * 0.08,
          background: isDanger
            ? "radial-gradient(circle,rgba(239,107,107,.55),transparent 70%)"
            : "radial-gradient(circle,rgba(212,175,55,.55),transparent 70%)",
        })}
      />
      <div style={ab({ top: 0, left: 0, right: 0, height: 7, backgroundColor: "rgba(255,255,255,.08)" })}>
        <div
          style={{
            height: "100%",
            width: `${interpolate(f, [0, D], [0, 100], CL)}%`,
            background: `linear-gradient(90deg,${C.goldDark},${C.gold},${C.goldBright})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// HUD atas ringkas (aman dari UI TikTok)
export const HudBar: React.FC = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: D } = useVideoConfig();
  const sec = Math.min(62, Math.floor(f / fps));
  const tot = Math.floor(D / fps);
  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const [phase, color] =
    f < 270 ? ["01/08 • NEWS HOOK", C.gold] :
    f < 540 ? ["02/08 • SPIKE", C.red] :
    f < 690 ? ["03/08 • HIGH LOT", C.red] :
    f < 960 ? ["04/08 • REBATE IB", C.amber] :
    f < 1140 ? ["05/08 • OVERTRADE", C.red] :
    f < 1440 ? ["06/08 • RISK CTRL", C.gold] :
    f < 1710 ? ["07/08 • HARD SL", C.green] : ["08/08 • AETHER", C.goldBright];

  return (
    <div
      style={ab({
        top: 112,
        left: 84,
        right: 150,
        height: 62,
        borderRadius: 18,
        backgroundColor: C.surface2,
        border: `1.5px solid ${color}55`,
        padding: "0 22px",
        ...fx("row", 0, { justifyContent: "space-between" }),
      })}
    >
      <span style={ts(HF, 20, 800, C.text)}>XAUUSD</span>
      <span style={ts(BF, 18, 800, color, { letterSpacing: 1.5 })}>{phase}</span>
      <span style={ts(BF, 18, 600, C.muted)}>{fmt(sec)}/{fmt(tot)}</span>
    </div>
  );
};

// Subtitle frasa-demi-frasa sinkron transkrip ASR
const PHRASES: readonly (readonly [number, number, string, string?])[] = [
  [0, 120, "Jujur aja, kenapa IB hobi teriak gas?", "HOOK"],
  [120, 270, "News NFP, CPI, PPI, atau FOMC.", "EVENTS"],
  [270, 410, "Spread melebar, slippage gila-gilaan.", "SPIKE"],
  [410, 540, "Candle naik turun dalam hitungan detik.", "VOLATILITY"],
  [540, 690, "Klik buy-sell lot gede = bahaya banget.", "RISK"],
  [690, 845, "Akun biru atau merah, rebate tetap jalan.", "REBATE"],
  [845, 960, "Lot kamu buka = masuk kantong IB.", "COMMISSION"],
  [960, 1140, "Semakin sering overtrade, makin tebal komisi.", "TRAP"],
  [1140, 1295, "Hati-hati ajakan entry volatilitas ekstrem.", "WARNING"],
  [1295, 1440, "Jaga aturan & risiko tetap terkontrol.", "DISCIPLINE"],
  [1440, 1585, "Aether Engine nggak jual mimpi profit instan.", "REALITY"],
  [1585, 1710, "Aturan jelas, hard SL, disiplin tanpa emosi.", "SYSTEM"],
  [1710, 1858, "Berisiko tinggi. Cek detail realistis di bio.", "CTA"],
];

export const SyncCaption: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hit = PHRASES.find(([a, b]) => f >= a && f < b);
  if (!hit) return null;
  const [a, b, text, badge] = hit;
  const p = sp(f, fps, a, 16, 360);
  const out = interpolate(f, [b - 5, b], [1, 0], CL);

  return (
    <div
      style={ab({
        bottom: 215,
        left: 84,
        right: 150,
        display: "flex",
        justifyContent: "center",
        opacity: p * out,
        transform: `translateY(${(1 - p) * 14}px)`,
      })}
    >
      <div
        style={{
          padding: "14px 24px",
          borderRadius: 18,
          backgroundColor: "rgba(9,10,14,0.95)",
          border: "1.5px solid rgba(212,175,55,0.4)",
          ...fx("row", 12, { justifyContent: "center" }),
        }}
      >
        {badge && (
          <span
            style={{
              ...ts(BF, 15, 800, "#090A0E"),
              backgroundColor: C.gold,
              padding: "4px 10px",
              borderRadius: 8,
            }}
          >
            {badge}
          </span>
        )}
        <span style={ts(HF, 29, 700, C.text)}>{text}</span>
      </div>
    </div>
  );
};

const FrameBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={fx("column", 0, { padding: "198px 150px 315px 84px", justifyContent: "center" })}>
    {children}
  </AbsoluteFill>
);

// Scene 1 (00:00 - 00:09): Kinetic News Matrix
export const M1_NewsHook: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = [
    ["NFP", 110, "Non-Farm Payrolls"],
    ["CPI", 150, "Inflation Print"],
    ["PPI", 190, "Producer Price"],
    ["FOMC", 230, "Rate Decision"],
  ] as const;

  return (
    <FrameBox>
      <div style={{ width: "100%" }}>
        <div style={{ ...ts(HF, 60, 800, C.text, { lineHeight: 1.06, marginBottom: 24 }), ...GOLD_TEXT }}>
          KENAPA IB
          <br />
          TERIAK GAS?
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {items.map(([code, at, sub]) => {
            const active = f >= at - 25;
            const p = sp(f, fps, at - 25, 16, 320);
            return (
              <div
                key={code}
                style={{
                  padding: "22px 20px",
                  borderRadius: 22,
                  backgroundColor: C.surface,
                  border: `1.5px solid ${active ? C.gold : "rgba(255,255,255,.1)"}`,
                  opacity: p,
                  transform: `scale(${0.92 + 0.08 * p})`,
                }}
              >
                <div style={ts(HF, 38, 800, active ? C.goldBright : C.muted)}>{code}</div>
                <div style={ts(BF, 19, 600, C.muted, { marginTop: 4 })}>{sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </FrameBox>
  );
};

// Scene 2 (00:09 - 00:18): Spread Gauge + Whip-saw SVG
export const M2_SpreadWhip: React.FC = () => {
  const f = useCurrentFrame();
  const spreadPips = Math.round(ei(f, 0, 180, 12, 145));
  const slipMs = Math.round(ei(f, 30, 220, 45, 920));
  const pathLen = ei(f, 10, 240, 0, 100);

  return (
    <FrameBox>
      <div style={{ width: "100%" }}>
        <div style={fx("row", 14, { marginBottom: 18, alignItems: "stretch" })}>
          <div style={{ flex: 1, padding: 20, borderRadius: 22, backgroundColor: C.redBg, border: `1.5px solid ${C.redBd}` }}>
            <div style={ts(BF, 17, 700, C.muted)}>SPREAD</div>
            <div style={ts(HF, 46, 800, C.red)}>{spreadPips} pts</div>
          </div>
          <div style={{ flex: 1, padding: 20, borderRadius: 22, backgroundColor: C.surface, border: `1.5px solid ${C.amber}66` }}>
            <div style={ts(BF, 17, 700, C.muted)}>SLIPPAGE</div>
            <div style={ts(HF, 46, 800, C.amber)}>{slipMs} ms</div>
          </div>
        </div>
        <div style={{ padding: 22, borderRadius: 26, backgroundColor: C.surface, border: `1.5px solid ${C.redBd}` }}>
          <svg width="100%" viewBox="0 0 700 340" style={{ display: "block" }}>
            <rect x={8} y={170 - spreadPips * 0.65} width={684} height={spreadPips * 1.3} fill="rgba(239,107,107,.16)" />
            <path
              d="M15 180 L95 160 L165 210 L245 35 L320 305 L405 60 L485 275 L565 105 L645 235 L690 150"
              fill="none"
              stroke={C.goldBright}
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={100 - pathLen}
            />
          </svg>
        </div>
      </div>
    </FrameBox>
  );
};

// Scene 3 (00:18 - 00:23): High Lot Warning
export const M3_HighLot: React.FC = () => {
  const f = useCurrentFrame();
  const lot = ei(f, 0, 120, 0.5, 10.0).toFixed(1);
  return (
    <FrameBox>
      <div style={{ width: "100%", textAlign: "center", padding: 34, borderRadius: 30, backgroundColor: C.redBg, border: `2px solid ${C.redBd}` }}>
        <div style={ts(BF, 22, 800, C.red, { letterSpacing: 2.5 })}>BUY / SELL SAAT NEWS</div>
        <div style={{ ...ts(HF, 104, 800, C.text, { margin: "12px 0" }) }}>{lot} LOT</div>
        <div style={ts(HF, 30, 700, C.red)}>STOP OUT / MC RISK</div>
      </div>
    </FrameBox>
  );
};

// Scene 4 (00:23 - 00:32): Rebate Stream (Blue vs Red)
export const M4_RebateStream: React.FC = () => {
  const f = useCurrentFrame();
  const rebate = Math.round(ei(f, 0, 240, 240, 6420));
  return (
    <FrameBox>
      <div style={{ width: "100%" }}>
        <div style={{ padding: 28, borderRadius: 28, backgroundColor: C.surface, border: `2px solid ${C.gold}66`, textAlign: "center", marginBottom: 18 }}>
          <div style={ts(BF, 20, 700, C.muted)}>REBATE MASUK KANTONG IB</div>
          <div style={{ ...ts(HF, 92, 800, C.gold, { marginTop: 6 }), ...GOLD_TEXT }}>+${rebate}</div>
        </div>
        <div style={fx("row", 14)}>
          <div style={{ flex: 1, padding: 20, borderRadius: 20, backgroundColor: "rgba(52,211,153,.12)", border: `1.5px solid ${C.green}66`, textAlign: "center" }}>
            <div style={ts(HF, 24, 800, C.green)}>AKUN BIRU</div>
            <div style={ts(BF, 19, 700, C.text, { marginTop: 4 })}>REBATE ✓</div>
          </div>
          <div style={{ flex: 1, padding: 20, borderRadius: 20, backgroundColor: C.redBg, border: `1.5px solid ${C.redBd}`, textAlign: "center" }}>
            <div style={ts(HF, 24, 800, C.red)}>AKUN MERAH</div>
            <div style={ts(BF, 19, 700, C.text, { marginTop: 4 })}>REBATE ✓</div>
          </div>
        </div>
      </div>
    </FrameBox>
  );
};

// Scene 5 (00:32 - 00:38): Overtrade Counter
export const M5_Overtrade: React.FC = () => {
  const f = useCurrentFrame();
  const trades = Math.round(ei(f, 0, 160, 2, 38));
  const comm = Math.round(ei(f, 0, 160, 180, 3920));
  return (
    <FrameBox>
      <div style={{ width: "100%", padding: 30, borderRadius: 28, backgroundColor: C.surface, border: `2px solid ${C.redBd}` }}>
        <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 18 })}>
          <span style={ts(BF, 20, 700, C.muted)}>OVERTRADE COUNT</span>
          <span style={ts(HF, 44, 800, C.red)}>{trades}x</span>
        </div>
        <div style={{ height: 18, borderRadius: 99, backgroundColor: "rgba(255,255,255,.08)", overflow: "hidden", marginBottom: 22 }}>
          <div style={{ width: `${ei(f, 0, 160, 12, 100)}%`, height: "100%", background: `linear-gradient(90deg,${C.amber},${C.red})` }} />
        </div>
        <div style={ts(HF, 38, 800, C.goldBright)}>KOMISI IB: +${comm}</div>
      </div>
    </FrameBox>
  );
};

// Scene 6 (00:38 - 00:48): Risk Control Radar
export const M6_RiskRadar: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rows = [
    ["SKIP HYPE NEWS", "NO FOMO"],
    ["RISK TERUKUR", "MAX DD LOCK"],
    ["EKSEKUSI SISTEM", "NO EMOSI"],
  ];
  return (
    <FrameBox>
      <div style={fx("column", 16, { width: "100%", alignItems: "stretch" })}>
        {rows.map(([a, b], i) => {
          const p = sp(f, fps, i * 45, 16, 300);
          return (
            <div
              key={a}
              style={{
                ...fx("row", 0, {
                  justifyContent: "space-between",
                  padding: "22px 24px",
                  borderRadius: 22,
                  backgroundColor: C.surface,
                  border: `1.5px solid ${C.gold}55`,
                  opacity: p,
                  transform: `translateX(${(1 - p) * 28}px)`,
                }),
              }}
            >
              <span style={ts(HF, 28, 800, C.text)}>{a}</span>
              <span style={ts(BF, 20, 800, C.gold)}>{b}</span>
            </div>
          );
        })}
      </div>
    </FrameBox>
  );
};

// Scene 7 (00:48 - 00:57): Aether Engine Core Pillars
export const M7_AetherCore: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pillars = [
    ["HARD STOP LOSS", "Terpasang sejak entry"],
    ["ATURAN JELAS", "Tanpa janji profit instan"],
    ["DISIPLIN", "Eksekusi tanpa emosi"],
  ];
  return (
    <FrameBox>
      <div style={{ width: "100%" }}>
        <div style={{ ...ts(HF, 48, 800, C.goldBright, { marginBottom: 20 }) }}>AETHER ENGINE</div>
        <div style={fx("column", 14, { alignItems: "stretch" })}>
          {pillars.map(([t, d], i) => {
            const p = sp(f, fps, i * 42, 16, 300);
            return (
              <div
                key={t}
                style={{
                  padding: "20px 24px",
                  borderRadius: 22,
                  backgroundColor: C.surface,
                  border: `1.5px solid ${C.green}55`,
                  opacity: p,
                  transform: `translateY(${(1 - p) * 18}px)`,
                }}
              >
                <div style={ts(HF, 28, 800, C.green)}>{t}</div>
                <div style={ts(BF, 21, 500, C.muted)}>{d}</div>
              </div>
            );
          })}
        </div>
      </div>
    </FrameBox>
  );
};

// Scene 8 (00:57 - 01:02): Disclaimer + Logo + Bio CTA
export const M8_Cta: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = sp(f, fps, 0, 16, 300);
  const pulse = 1 + Math.sin(f / 5) * 0.035;
  return (
    <FrameBox>
      <div style={{ width: "100%", textAlign: "center", opacity: p, transform: `scale(${0.92 + 0.08 * p})` }}>
        <div style={ts(BF, 22, 700, C.red, { marginBottom: 18 })}>TRADING TETAP BERISIKO TINGGI</div>
        <Img
          src={staticFile("logo.png")}
          style={{ width: 310, height: 225, objectFit: "contain", filter: "drop-shadow(0 14px 34px rgba(212,175,55,.35))" }}
        />
        <div
          style={{
            marginTop: 24,
            padding: "20px 38px",
            borderRadius: 999,
            background: `linear-gradient(135deg,${C.goldBright},${C.gold} 55%,${C.goldDark})`,
            ...ts(HF, 28, 800, "#090A0E"),
            display: "inline-block",
            transform: `scale(${pulse})`,
          }}
        >
          DETAIL REALISTIS • LINK BIO →
        </div>
      </div>
    </FrameBox>
  );
};
