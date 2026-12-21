import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadM } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadI } from "@remotion/google-fonts/Inter";

export const { fontFamily: HF } = loadM("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: BF } = loadI("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });

export const C = {
  bg: "#090A0E",
  surface: "rgba(18,20,28,0.92)",
  surface2: "rgba(12,14,20,0.90)",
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

const sp = (f: number, fps: number, d = 0, dg = 22, sf = 210) =>
  spring({ frame: Math.max(0, f - d), fps, config: { damping: dg, stiffness: sf, mass: 0.9 } });

const ei = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { ...CL, easing: Easing.bezier(0.22, 1, 0.36, 1) });

const ab = (x: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...x });
const fx = (dir: "row" | "column", gap = 0, extra?: React.CSSProperties): React.CSSProperties =>
  ({ display: "flex", flexDirection: dir, alignItems: "center", gap, ...extra });
const ts = (ff: string, s: number, w: number, c: string, x?: React.CSSProperties): React.CSSProperties =>
  ({ fontFamily: ff, fontSize: s, fontWeight: w, color: c, ...x });

// Transisi cross-fade + zoom/slide halus antar scene
export const SceneWrap: React.FC<{
  children: React.ReactNode;
  fadeIn?: number;
  fadeOut?: number;
  slideY?: number;
}> = ({ children, fadeIn = 14, fadeOut = 14, slideY = 22 }) => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const oIn = fadeIn > 0 ? ei(f, 0, fadeIn, 0, 1) : 1;
  const oOut = fadeOut > 0 ? ei(f, Math.max(0, D - fadeOut), D, 1, 0) : 1;
  const y = ei(f, 0, Math.max(1, fadeIn + 6), slideY, 0);
  const scale = ei(f, 0, D, 0.985, 1.02);

  return (
    <AbsoluteFill
      style={{
        opacity: oIn * oOut,
        transform: `translate3d(0,${y}px,0) scale(${scale})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// Latar kinetik obsidian + grid + scanline + ticker strip
export const KineticBg: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const drift = (f * 2.4) % 96;
  const scanY = ((f * 7) % 1920);
  const isDanger = (f >= 270 && f < 690) || (f >= 960 && f < 1440);
  const pulse = 0.5 + 0.5 * Math.sin(f / 11);

  const dots = Array.from({ length: 14 }, (_, i) => {
    const x = ((i * 97 + f * (0.4 + (i % 3) * 0.25)) % 1080);
    const y = ((i * 173 - f * (0.6 + (i % 4) * 0.2) + 1920) % 1920);
    return { x, y, r: 2 + (i % 3), o: 0.14 + ((i % 5) * 0.04) };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      <div
        style={ab({
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(212,175,55,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.055) 1px,transparent 1px)",
          backgroundSize: "96px 96px",
          transform: `translate3d(${-drift}px, ${Math.sin(f / 42) * 16}px, 0)`,
        })}
      />
      <div
        style={ab({
          width: 980,
          height: 980,
          borderRadius: "50%",
          top: 240 + Math.cos(f / 55) * 32,
          left: 50 + Math.sin(f / 48) * 36,
          opacity: 0.15 + pulse * 0.08,
          background: isDanger
            ? "radial-gradient(circle,rgba(239,107,107,.58),transparent 70%)"
            : "radial-gradient(circle,rgba(212,175,55,.58),transparent 70%)",
        })}
      />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={ab({ inset: 0, pointerEvents: "none" })}>
        {dots.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={isDanger ? C.red : C.gold} opacity={d.o} />
        ))}
        <line x1={0} y1={scanY} x2={1080} y2={scanY} stroke="rgba(212,175,55,0.08)" strokeWidth={2} />
      </svg>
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

// HUD atas + live ticker bar
export const HudBar: React.FC = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: D } = useVideoConfig();
  const sec = Math.min(63, Math.floor(f / fps));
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

  const tickShift = (f * 3.8) % 520;
  const ticks = ["XAUUSD 2742.8", "SPREAD +14.2", "NFP VOLATILE", "REBATE ACTIVE", "HARD SL LOCK"];

  return (
    <div style={ab({ top: 112, left: 84, right: 150, ...fx("column", 8, { alignItems: "stretch" }) })}>
      <div
        style={{
          height: 60,
          borderRadius: 18,
          backgroundColor: C.surface2,
          border: `1.5px solid ${color}55`,
          padding: "0 22px",
          ...fx("row", 0, { justifyContent: "space-between" }),
        }}
      >
        <div style={fx("row", 8)}>
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              backgroundColor: color,
              transform: `scale(${0.85 + 0.3 * Math.sin(f / 6)})`,
            }}
          />
          <span style={ts(HF, 20, 800, C.text)}>XAUUSD</span>
        </div>
        <span style={ts(BF, 17, 800, color, { letterSpacing: 1.5 })}>{phase}</span>
        <span style={ts(BF, 17, 600, C.muted)}>{fmt(sec)}/{fmt(tot)}</span>
      </div>

      <div
        style={{
          height: 28,
          borderRadius: 10,
          backgroundColor: "rgba(12,14,20,0.72)",
          border: "1px solid rgba(255,255,255,0.07)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 4,
            left: -tickShift,
            ...fx("row", 28),
            whiteSpace: "nowrap",
          }}
        >
          {[...ticks, ...ticks, ...ticks].map((t, i) => (
            <span key={i} style={ts(BF, 13, 700, i % 2 === 0 ? C.gold : C.muted)}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// Subtitle frasa-demi-frasa sinkron transkrip + ekor aman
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
  [1710, 1890, "Berisiko tinggi. Cek detail realistis di bio.", "CTA"],
];

export const SyncCaption: React.FC = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: D } = useVideoConfig();
  const hit = PHRASES.find(([a, b]) => f >= a && f < b);
  if (!hit) return null;
  const [a, b, text, badge] = hit;
  const p = sp(f, fps, a, 20, 240);
  const out = ei(f, Math.min(b - 6, D - 8), Math.min(b, D), 1, 0);

  return (
    <div
      style={ab({
        bottom: 215,
        left: 84,
        right: 150,
        display: "flex",
        justifyContent: "center",
        opacity: p * out,
        transform: `translate3d(0,${(1 - p) * 16}px,0)`,
      })}
    >
      <div
        style={{
          padding: "14px 24px",
          borderRadius: 18,
          backgroundColor: "rgba(9,10,14,0.95)",
          border: "1.5px solid rgba(212,175,55,0.42)",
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
  <AbsoluteFill style={fx("column", 0, { padding: "225px 150px 315px 84px", justifyContent: "center" })}>
    {children}
  </AbsoluteFill>
);

const MiniBars: React.FC<{ color: string; seed: number }> = ({ color, seed }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ ...fx("row", 5, { height: 28, alignItems: "flex-end", marginTop: 10 }) }}>
      {Array.from({ length: 8 }, (_, i) => {
        const h = 8 + 18 * (0.5 + 0.5 * Math.sin(f / 5 + i * 0.9 + seed));
        return <div key={i} style={{ width: 6, height: h, borderRadius: 4, backgroundColor: color, opacity: 0.85 }} />;
      })}
    </div>
  );
};

// Scene 1 (00:00 - 00:09): Kinetic News Matrix + Live Pulse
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
    <SceneWrap>
      <FrameBox>
        <div style={{ width: "100%" }}>
          <div style={{ ...ts(HF, 58, 800, C.text, { lineHeight: 1.06, marginBottom: 22 }), ...GOLD_TEXT }}>
            KENAPA IB
            <br />
            TERIAK GAS?
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {items.map(([code, at, sub], idx) => {
              const active = f >= at - 25;
              const p = sp(f, fps, at - 25, 20, 220);
              return (
                <div
                  key={code}
                  style={{
                    padding: "20px 20px",
                    borderRadius: 22,
                    backgroundColor: C.surface,
                    border: `1.5px solid ${active ? C.gold : "rgba(255,255,255,.12)"}`,
                    opacity: p,
                    transform: `translate3d(0,${(1 - p) * 18}px,0) scale(${0.95 + 0.05 * p})`,
                  }}
                >
                  <div style={fx("row", 0, { justifyContent: "space-between" })}>
                    <span style={ts(HF, 36, 800, active ? C.goldBright : C.muted)}>{code}</span>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: active ? C.green : C.amber }} />
                  </div>
                  <div style={ts(BF, 18, 600, C.muted, { marginTop: 4 })}>{sub}</div>
                  <MiniBars color={active ? C.gold : C.muted} seed={idx} />
                </div>
              );
            })}
          </div>
        </div>
      </FrameBox>
    </SceneWrap>
  );
};

// Scene 2 (00:09 - 00:18): Spread Gauge + Whip-saw SVG + Bid/Ask
export const M2_SpreadWhip: React.FC = () => {
  const f = useCurrentFrame();
  const spreadPips = Math.round(ei(f, 0, 190, 12, 145));
  const slipMs = Math.round(ei(f, 30, 230, 45, 920));
  const pathLen = ei(f, 10, 250, 0, 100);
  const jitter = Math.sin(f / 2.2) * 4;

  return (
    <SceneWrap>
      <FrameBox>
        <div style={{ width: "100%" }}>
          <div style={fx("row", 14, { marginBottom: 16, alignItems: "stretch" })}>
            <div style={{ flex: 1, padding: 18, borderRadius: 22, backgroundColor: C.redBg, border: `1.5px solid ${C.redBd}` }}>
              <div style={ts(BF, 16, 700, C.muted)}>SPREAD</div>
              <div style={ts(HF, 44, 800, C.red)}>{spreadPips} pts</div>
              <MiniBars color={C.red} seed={2} />
            </div>
            <div style={{ flex: 1, padding: 18, borderRadius: 22, backgroundColor: C.surface, border: `1.5px solid ${C.amber}66` }}>
              <div style={ts(BF, 16, 700, C.muted)}>SLIPPAGE</div>
              <div style={ts(HF, 44, 800, C.amber)}>{slipMs} ms</div>
              <MiniBars color={C.amber} seed={5} />
            </div>
          </div>
          <div style={{ padding: 20, borderRadius: 26, backgroundColor: C.surface, border: `1.5px solid ${C.redBd}` }}>
            <svg width="100%" viewBox="0 0 700 330" style={{ display: "block" }}>
              <rect x={8} y={165 - spreadPips * 0.65 + jitter} width={684} height={spreadPips * 1.3} fill="rgba(239,107,107,.16)" />
              <line x1={8} y1={165 - spreadPips * 0.65 + jitter} x2={692} y2={165 - spreadPips * 0.65 + jitter} stroke={C.red} strokeWidth={2} strokeDasharray="8 6" />
              <line x1={8} y1={165 + spreadPips * 0.65 - jitter} x2={692} y2={165 + spreadPips * 0.65 - jitter} stroke={C.red} strokeWidth={2} strokeDasharray="8 6" />
              <path
                d="M15 175 L95 155 L165 205 L245 32 L320 298 L405 58 L485 270 L565 102 L645 232 L690 148"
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
    </SceneWrap>
  );
};

// Scene 3 (00:18 - 00:23): High Lot Warning + Margin Meter
export const M3_HighLot: React.FC = () => {
  const f = useCurrentFrame();
  const lot = ei(f, 0, 130, 0.5, 10.0).toFixed(1);
  const riskPct = Math.round(ei(f, 0, 130, 12, 96));

  return (
    <SceneWrap>
      <FrameBox>
        <div style={{ width: "100%", textAlign: "center", padding: 32, borderRadius: 30, backgroundColor: C.redBg, border: `2px solid ${C.redBd}` }}>
          <div style={ts(BF, 21, 800, C.red, { letterSpacing: 2.5 })}>BUY / SELL SAAT NEWS</div>
          <div style={{ ...ts(HF, 100, 800, C.text, { margin: "10px 0" }) }}>{lot} LOT</div>
          <div style={{ height: 14, borderRadius: 99, backgroundColor: "rgba(0,0,0,.35)", overflow: "hidden", margin: "16px 0 12px" }}>
            <div style={{ width: `${riskPct}%`, height: "100%", background: `linear-gradient(90deg,${C.amber},${C.red})` }} />
          </div>
          <div style={ts(HF, 28, 700, C.red)}>EXPOSURE {riskPct}% • STOP OUT RISK</div>
        </div>
      </FrameBox>
    </SceneWrap>
  );
};

// Scene 4 (00:23 - 00:32): Rebate Stream + Lot Log
export const M4_RebateStream: React.FC = () => {
  const f = useCurrentFrame();
  const rebate = Math.round(ei(f, 0, 250, 240, 6420));
  const rows = [
    ["1.0 LOT", "AKUN BIRU", "+$180", C.green],
    ["2.5 LOT", "AKUN MERAH", "+$450", C.red],
    ["5.0 LOT", "STOP OUT", "+$900", C.goldBright],
  ] as const;

  return (
    <SceneWrap>
      <FrameBox>
        <div style={{ width: "100%" }}>
          <div style={{ padding: 26, borderRadius: 28, backgroundColor: C.surface, border: `2px solid ${C.gold}66`, textAlign: "center", marginBottom: 16 }}>
            <div style={ts(BF, 19, 700, C.muted)}>REBATE MASUK KANTONG IB</div>
            <div style={{ ...ts(HF, 88, 800, C.gold, { marginTop: 4 }), ...GOLD_TEXT }}>+${rebate}</div>
          </div>
          <div style={fx("column", 12, { alignItems: "stretch" })}>
            {rows.map(([lot, st, gain, col], i) => {
              const p = ei(f, i * 45, i * 45 + 35, 0, 1);
              return (
                <div
                  key={lot}
                  style={{
                    ...fx("row", 0, {
                      justifyContent: "space-between",
                      padding: "16px 22px",
                      borderRadius: 20,
                      backgroundColor: C.surface2,
                      border: `1.5px solid ${col}55`,
                      opacity: p,
                      transform: `translate3d(${(1 - p) * 24}px,0,0)`,
                    }),
                  }}
                >
                  <span style={ts(HF, 24, 800, C.text)}>{lot}</span>
                  <span style={ts(BF, 19, 700, C.muted)}>{st}</span>
                  <span style={ts(HF, 24, 800, col)}>{gain}</span>
                </div>
              );
            })}
          </div>
        </div>
      </FrameBox>
    </SceneWrap>
  );
};

// Scene 5 (00:32 - 00:38): Overtrade Counter
export const M5_Overtrade: React.FC = () => {
  const f = useCurrentFrame();
  const trades = Math.round(ei(f, 0, 165, 2, 38));
  const comm = Math.round(ei(f, 0, 165, 180, 3920));
  const pct = ei(f, 0, 165, 12, 100);

  return (
    <SceneWrap>
      <FrameBox>
        <div style={{ width: "100%", padding: 28, borderRadius: 28, backgroundColor: C.surface, border: `2px solid ${C.redBd}` }}>
          <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 16 })}>
            <span style={ts(BF, 19, 700, C.muted)}>OVERTRADE COUNT</span>
            <span style={ts(HF, 44, 800, C.red)}>{trades}x</span>
          </div>
          <div style={{ height: 18, borderRadius: 99, backgroundColor: "rgba(255,255,255,.08)", overflow: "hidden", marginBottom: 20 }}>
            <div style={{ width: `${pct}%`, height: "100%", background: `linear-gradient(90deg,${C.amber},${C.red})` }} />
          </div>
          <div style={fx("row", 0, { justifyContent: "space-between" })}>
            <span style={ts(HF, 34, 800, C.goldBright)}>KOMISI IB: +${comm}</span>
            <MiniBars color={C.gold} seed={7} />
          </div>
        </div>
      </FrameBox>
    </SceneWrap>
  );
};

// Scene 6 (00:38 - 00:48): Risk Control Radar
export const M6_RiskRadar: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rows = [
    ["SKIP HYPE NEWS", "NO FOMO", C.amber],
    ["RISK TERUKUR", "MAX DD LOCK", C.gold],
    ["EKSEKUSI SISTEM", "NO EMOSI", C.green],
  ] as const;

  return (
    <SceneWrap>
      <FrameBox>
        <div style={fx("column", 16, { width: "100%", alignItems: "stretch" })}>
          {rows.map(([a, b, col], i) => {
            const p = sp(f, fps, i * 48, 20, 220);
            return (
              <div
                key={a}
                style={{
                  ...fx("row", 0, {
                    justifyContent: "space-between",
                    padding: "22px 24px",
                    borderRadius: 22,
                    backgroundColor: C.surface,
                    border: `1.5px solid ${col}66`,
                    opacity: p,
                    transform: `translate3d(${(1 - p) * 26}px,0,0)`,
                  }),
                }}
              >
                <span style={ts(HF, 28, 800, C.text)}>{a}</span>
                <span style={{ ...ts(BF, 18, 800, col), backgroundColor: `${col}1A`, padding: "6px 12px", borderRadius: 10 }}>{b}</span>
              </div>
            );
          })}
        </div>
      </FrameBox>
    </SceneWrap>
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
    <SceneWrap>
      <FrameBox>
        <div style={{ width: "100%" }}>
          <div style={{ ...ts(HF, 48, 800, C.goldBright, { marginBottom: 18 }) }}>AETHER ENGINE</div>
          <div style={fx("column", 14, { alignItems: "stretch" })}>
            {pillars.map(([t, d], i) => {
              const p = sp(f, fps, i * 42, 20, 220);
              return (
                <div
                  key={t}
                  style={{
                    padding: "20px 24px",
                    borderRadius: 22,
                    backgroundColor: C.surface,
                    border: `1.5px solid ${C.green}66`,
                    opacity: p,
                    transform: `translate3d(0,${(1 - p) * 18}px,0)`,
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
    </SceneWrap>
  );
};

// Scene 8 (00:57 - 01:03): Disclaimer + Logo + Bio CTA (tidak terpotong)
export const M8_Cta: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = sp(f, fps, 0, 20, 220);
  const pulse = 1 + Math.sin(f / 7) * 0.03;

  return (
    <SceneWrap fadeOut={0}>
      <FrameBox>
        <div style={{ width: "100%", textAlign: "center", opacity: p, transform: `scale(${0.95 + 0.05 * p})` }}>
          <div style={ts(BF, 21, 700, C.red, { marginBottom: 16 })}>TRADING TETAP BERISIKO TINGGI</div>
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
    </SceneWrap>
  );
};
