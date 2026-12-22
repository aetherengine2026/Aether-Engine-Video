import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadM } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadI } from "@remotion/google-fonts/Inter";

export const { fontFamily: HF } = loadM("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: BF } = loadI("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });

export const C = {
  bg: "#0B0B0D",
  card: "rgba(22, 20, 18, 0.94)",
  cardSoft: "rgba(15, 14, 13, 0.90)",
  gold: "#D4AF37",
  goldBright: "#F3DA82",
  goldDim: "rgba(212, 175, 55, 0.36)",
  text: "#F5F5F7",
  muted: "#A6A39B",
  red: "#EF6B6B",
  redSoft: "rgba(239, 107, 107, 0.14)",
  redBd: "rgba(239, 107, 107, 0.55)",
  green: "#34D399",
  amber: "#F0A84B",
};

export const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const sp = (f: number, fps: number, d = 0, dg = 18, sf = 280) =>
  spring({ frame: Math.max(0, f - d), fps, config: { damping: dg, stiffness: sf, mass: 0.85 } });

const ei = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { ...CL, easing: Easing.bezier(0.22, 1, 0.36, 1) });

const ab = (x: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...x });
const fx = (dir: "row" | "column", gap = 0, extra?: React.CSSProperties): React.CSSProperties =>
  ({ display: "flex", flexDirection: dir, alignItems: "center", gap, ...extra });
const ts = (ff: string, s: number, w: number, c: string, x?: React.CSSProperties): React.CSSProperties =>
  ({ fontFamily: ff, fontSize: s, fontWeight: w, color: c, ...x });

// 21 Cue persis dari subtitles.srt (30fps, total 1900 frames)
export const SRT_CUES: readonly (readonly [number, number, string])[] = [
  [2, 47, "Ah! Jujur,"],
  [56, 132, "kenapa sih banyak IB hobi banget teriak,"],
  [141, 275, "\"Gas news NFP, CPI, PPI, atau FOMC!"],
  [288, 324, "Gampang!\"?"],
  [330, 410, "Pas news besar rilis, spread melebar,"],
  [415, 548, "slippage gila-gilaan, dan candle naik turun dalam hitungan detik."],
  [569, 648, "Buat trader yang asal klik buy sell, pakai lot gede,"],
  [648, 706, "itu bahaya banget."],
  [732, 819, "Tapi buat IB, mau akun kamu biru atau merah,"],
  [827, 949, "rebate dari lot yang kamu buka tetap jalan masuk ke kantong mereka."],
  [968, 1026, "Semakin sering kamu overtrade pas news,"],
  [1026, 1094, "semakin tebal komisi mereka."],
  [1107, 1237, "Makanya hati-hati sama ajakan entry pas volatilitas ekstrem."],
  [1256, 1338, "Trading itu bukan soal ikut ramean pas news,"],
  [1338, 1434, "tapi soal menjaga aturan dan risiko tetap terkontrol."],
  [1450, 1556, "Aether Engine sendiri nggak jual mimpi profit instan dari news."],
  [1563, 1620, "Fokusnya satu: aturan jelas,"],
  [1625, 1717, "hard stop loss, dan eksekusi disiplin tanpa emosi."],
  [1748, 1790, "Trading tetap berisiko tinggi."],
  [1797, 1853, "Kalau mau lihat detailnya secara realistis,"],
  [1856, 1886, "cek link di bio."],
];

// Background seragam ala video_1: obsidian hangat + grid tipis + glow atas
export const FeedBg: React.FC = () => {
  const f = useCurrentFrame();
  const isRisk = f >= 330 && f < 1256;
  const glow = isRisk ? "rgba(239,107,107,0.11)" : "rgba(212,175,55,0.11)";
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      <div
        style={ab({
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(212,175,55,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.045) 1px,transparent 1px)",
          backgroundSize: "76px 76px",
          transform: `translate3d(${-(f * 0.6) % 76}px, 0, 0)`,
        })}
      />
      <div
        style={ab({
          width: 960,
          height: 620,
          borderRadius: "50%",
          top: 190,
          left: 60,
          background: `radial-gradient(circle, ${glow}, transparent 72%)`,
        })}
      />
    </AbsoluteFill>
  );
};

// Top HUD persis gaya video_1: XAUUSD • MODE | 5 segmen | LABEL 00:xx/01:03
export const FeedHud: React.FC = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: D } = useVideoConfig();
  const sec = Math.min(63, Math.floor(f / fps));
  const tot = Math.floor(D / fps);
  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const [seg, mode, tag, col] =
    f < 330 ? [0, "NEWS", "REALITA", C.gold] :
    f < 732 ? [1, "SPIKE", "RISIKO", C.red] :
    f < 1107 ? [2, "REBATE", "KOMISI IB", C.amber] :
    f < 1450 ? [3, "DISIPLIN", "ATURAN", C.gold] : [4, "AETHER", "SISTEM", C.goldBright];

  return (
    <div
      style={ab({
        top: 64,
        left: 44,
        right: 44,
        ...fx("row", 0, { justifyContent: "space-between" }),
      })}
    >
      <div style={fx("row", 10)}>
        <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: col }} />
        <span style={ts(HF, 22, 800, C.text)}>XAUUSD</span>
        <span style={ts(BF, 18, 600, C.muted)}>• {mode}</span>
      </div>
      <div style={fx("row", 7)}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              width: i === seg ? 44 : 18,
              height: 6,
              borderRadius: 99,
              backgroundColor: i <= seg ? col : "rgba(255,255,255,0.16)",
            }}
          />
        ))}
      </div>
      <div style={fx("row", 10)}>
        <span style={ts(BF, 18, 800, col)}>{tag}</span>
        <span style={ts(BF, 18, 600, C.muted)}>{fmt(sec)}/{fmt(tot)}</span>
      </div>
    </div>
  );
};

// Caption pill word-by-word highlight ala video_1
export const FeedCaption: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hit = SRT_CUES.find(([a, b]) => f >= a && f <= b + 5);
  if (!hit) return null;
  const [a, b, text] = hit;
  const words = text.split(/\s+/).filter(Boolean);
  const step = Math.max(1, (b - a) / words.length);
  const active = Math.min(words.length - 1, Math.max(0, Math.floor((f - a) / step)));
  const pop = sp(f, fps, a, 18, 360);

  return (
    <div
      style={ab({
        bottom: 245,
        left: 56,
        right: 56,
        display: "flex",
        justifyContent: "center",
        opacity: Math.min(1, pop * 1.4),
        transform: `translate3d(0, ${(1 - pop) * 12}px, 0)`,
      })}
    >
      <div
        style={{
          padding: "14px 24px",
          borderRadius: 18,
          backgroundColor: "rgba(10, 10, 12, 0.94)",
          border: "1px solid rgba(255,255,255,0.12)",
          ...fx("row", 8, { flexWrap: "wrap", justifyContent: "center", maxWidth: 920 }),
        }}
      >
        {words.map((w, i) => {
          const isCur = i === active;
          return (
            <span
              key={`${a}-${i}`}
              style={{
                ...ts(HF, 30, 800, isCur ? "#101114" : C.text, {
                  padding: isCur ? "2px 9px" : "2px 2px",
                  borderRadius: 8,
                  backgroundColor: isCur ? C.goldBright : "transparent",
                }),
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const Pill: React.FC<{ label: string; color?: string }> = ({ label, color = C.gold }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "8px 18px",
      borderRadius: 999,
      backgroundColor: `${color}18`,
      border: `1px solid ${color}66`,
      ...ts(BF, 18, 700, color, { letterSpacing: 2 }),
      marginBottom: 18,
    }}
  >
    <span style={{ width: 7, height: 7, borderRadius: "50%", backgroundColor: color }} />
    {label}
  </div>
);

const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={fx("column", 0, { padding: "155px 52px 395px 52px", justifyContent: "center" })}>
    {children}
  </AbsoluteFill>
);

// 1. Hook News (0 - 330): Card setup NFP/CPI/PPI/FOMC + candle preview
export const SceneNewsHook: React.FC = () => {
  const f = useCurrentFrame();
  const count = Math.min(4, 1 + Math.floor(ei(f, 90, 275, 0, 4)));
  const tags = ["NFP", "CPI", "PPI", "FOMC"];
  const bars = [140, 155, 132, 168, 120, 182, 108, 195, 125, 172];

  return (
    <Stage>
      <div style={{ width: "100%", textAlign: "center" }}>
        <Pill label="REALITA IB & NEWS" />
        <div style={{ ...ts(HF, 52, 800, C.text, { lineHeight: 1.12, marginBottom: 26 }) }}>
          Banyak IB teriak <span style={{ color: C.goldBright }}>GAS NEWS</span>
        </div>
        <div style={{ width: "100%", borderRadius: 28, backgroundColor: C.card, border: `1.5px solid ${C.goldDim}`, padding: 28 }}>
          <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 18 })}>
            <span style={ts(HF, 22, 800, C.text)}>XAUUSD • RILIS</span>
            <span style={ts(BF, 18, 700, C.goldBright)}>HIGH IMPACT</span>
          </div>
          <div style={{ ...fx("row", 12, { height: 220, alignItems: "flex-end", justifyContent: "space-between", padding: "0 10px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)" })}>
            {bars.map((h, i) => {
              const show = ei(f, i * 18, i * 18 + 20, 0, 1);
              const isRed = i % 2 === 1;
              return (
                <div key={i} style={{ width: 42, height: h * show, borderRadius: 6, backgroundColor: isRed ? C.red : C.green, opacity: 0.9 }} />
              );
            })}
          </div>
          <div style={{ ...fx("row", 12, { justifyContent: "space-between", marginTop: 20 }) }}>
            {tags.map((t, i) => {
              const active = i < count;
              return (
                <div key={t} style={{ flex: 1, padding: "12px 0", borderRadius: 14, backgroundColor: active ? "rgba(212,175,55,0.18)" : C.cardSoft, border: `1px solid ${active ? C.gold : "rgba(255,255,255,0.08)"}`, ...ts(HF, 22, 800, active ? C.goldBright : C.muted) }}>
                  {t}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Stage>
  );
};

// 2. Spike & Lot Bahaya (330 - 732): Spread melebar + Lot gede bahaya
export const SceneSpikeRisk: React.FC = () => {
  const f = useCurrentFrame();
  const spread = Math.round(ei(f, 0, 160, 14, 158));
  const isLot = f >= 239;
  const lot = ei(f, 239, 376, 0.5, 10.0).toFixed(1);

  return (
    <Stage>
      <div style={{ width: "100%", textAlign: "center" }}>
        <Pill label={isLot ? "RISIKO LOT GEDE" : "SPREAD & SLIPPAGE"} color={C.red} />
        <div style={{ ...ts(HF, 50, 800, C.text, { lineHeight: 1.12, marginBottom: 24 }) }}>
          {isLot ? <>Lot gede = <span style={{ color: C.red }}>bahaya banget</span></> : <>Candle meledak, <span style={{ color: C.red }}>slippage liar</span></>}
        </div>
        <div style={{ width: "100%", borderRadius: 28, backgroundColor: C.card, border: `1.5px solid ${C.redBd}`, padding: 28 }}>
          <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 14 })}>
            <span style={ts(HF, 22, 800, C.text)}>XAUUSD • NEWS</span>
            <span style={ts(HF, 22, 800, C.red)}>{isLot ? `${lot} LOT` : `SPREAD ${spread} PTS`}</span>
          </div>
          <svg width="100%" viewBox="0 0 860 320" style={{ display: "block" }}>
            <rect x={0} y={160 - spread * 0.65} width={860} height={spread * 1.3} fill={C.redSoft} />
            <line x1={0} y1={160 - spread * 0.65} x2={860} y2={160 - spread * 0.65} stroke={C.red} strokeWidth={3} strokeDasharray="10 8" />
            <line x1={0} y1={160 + spread * 0.65} x2={860} y2={160 + spread * 0.65} stroke={C.red} strokeWidth={3} strokeDasharray="10 8" />
            <path d="M20 175 L130 140 L240 240 L360 35 L480 285 L600 65 L720 250 L840 120" fill="none" stroke={C.goldBright} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ marginTop: 18, padding: "16px 20px", borderRadius: 16, backgroundColor: C.redSoft, border: `1px solid ${C.redBd}`, ...fx("row", 0, { justifyContent: "space-between" }) }}>
            <span style={ts(BF, 20, 700, C.muted)}>Eksekusi</span>
            <span style={ts(HF, 22, 800, C.red)}>{isLot ? "STOP OUT / MC" : "SLIPPAGE GILA"}</span>
          </div>
        </div>
      </div>
    </Stage>
  );
};

// 3. Rebate & Overtrade (732 - 1107): Gauge komisi + log biru/merah
export const SceneRebateTrap: React.FC = () => {
  const f = useCurrentFrame();
  const meter = Math.round(ei(f, 0, 340, 28, 96));
  const rebate = Math.round(ei(f, 0, 340, 180, 5420));

  return (
    <Stage>
      <div style={{ width: "100%", textAlign: "center" }}>
        <Pill label="JEBAKAN REBATE IB" color={C.amber} />
        <div style={{ ...ts(HF, 50, 800, C.text, { lineHeight: 1.12, marginBottom: 24 }) }}>
          Biru atau merah, <span style={{ color: C.goldBright }}>rebate jalan</span>
        </div>
        <div style={{ width: "100%", borderRadius: 28, backgroundColor: C.card, border: `1.5px solid ${C.goldDim}`, padding: 28 }}>
          <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 12 })}>
            <span style={ts(BF, 20, 700, C.muted)}>AKTIVITAS OVERTRADE</span>
            <span style={ts(HF, 36, 800, C.amber)}>{meter}%</span>
          </div>
          <div style={{ height: 18, borderRadius: 99, backgroundColor: "rgba(255,255,255,0.08)", overflow: "hidden", marginBottom: 24 }}>
            <div style={{ width: `${meter}%`, height: "100%", background: `linear-gradient(90deg, ${C.gold}, ${C.red})` }} />
          </div>
          <div style={fx("column", 14, { alignItems: "stretch" })}>
            {[
              ["AKUN BIRU", "Rebate masuk ✓", C.green],
              ["AKUN MERAH", "Rebate masuk ✓", C.red],
              ["TOTAL KOMISI IB", `+$${rebate}`, C.goldBright],
            ].map(([k, v, col]) => (
              <div key={k} style={{ padding: "18px 22px", borderRadius: 18, backgroundColor: C.cardSoft, border: "1px solid rgba(255,255,255,0.08)", ...fx("row", 0, { justifyContent: "space-between" }) }}>
                <span style={ts(HF, 24, 800, C.text)}>{k}</span>
                <span style={ts(HF, 24, 800, col)}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Stage>
  );
};

// 4. Disiplin & Aturan (1107 - 1450): Perbandingan Tanpa Aturan vs Aturan Terkontrol
export const SceneDiscipline: React.FC = () => {
  const f = useCurrentFrame();
  const showRule = f >= 149;

  return (
    <Stage>
      <div style={{ width: "100%", textAlign: "center" }}>
        <Pill label="ATURAN & RISIKO" />
        <div style={{ ...ts(HF, 50, 800, C.text, { lineHeight: 1.12, marginBottom: 24 }) }}>
          Bukan ikut ramean, <span style={{ color: C.green }}>jaga aturan</span>
        </div>
        <div style={{ width: "100%", borderRadius: 28, backgroundColor: C.card, border: `1.5px solid ${C.goldDim}`, padding: 28 }}>
          <svg width="100%" viewBox="0 0 860 280" style={{ display: "block", marginBottom: 18 }}>
            <path d="M20 90 L140 160 L240 110 L360 225 L480 175 L620 250 L840 230" fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="10 8" />
            <path d="M20 225 L190 190 L370 162 L560 124 L840 72" fill="none" stroke={C.green} strokeWidth={7} strokeLinecap="round" opacity={showRule ? 1 : 0.35} />
          </svg>
          <div style={fx("row", 14)}>
            <div style={{ flex: 1, padding: 18, borderRadius: 18, backgroundColor: C.redSoft, border: `1px solid ${C.redBd}` }}>
              <div style={ts(HF, 22, 800, C.red)}>✕ Ikut Ramean</div>
              <div style={ts(BF, 18, 600, C.muted, { marginTop: 4 })}>Volatilitas ekstrem</div>
            </div>
            <div style={{ flex: 1, padding: 18, borderRadius: 18, backgroundColor: "rgba(52,211,153,0.12)", border: "1px solid rgba(52,211,153,0.45)" }}>
              <div style={ts(HF, 22, 800, C.green)}>✓ Risiko Terkontrol</div>
              <div style={ts(BF, 18, 600, C.muted, { marginTop: 4 })}>Aturan tetap jalan</div>
            </div>
          </div>
        </div>
      </div>
    </Stage>
  );
};

// 5. Aether Engine Checklist + CTA (1450 - 1900): Persis gaya checklist akhir video_1
export const SceneAetherFinal: React.FC = () => {
  const f = useCurrentFrame();
  const activeCount = f < 113 ? 0 : f < 175 ? 1 : f < 298 ? 2 : 3;
  const isCta = f >= 347;

  const items = [
    ["01", "Aturan Jelas", "Tanpa janji profit instan"],
    ["02", "Hard Stop Loss", "Wajib terpasang tiap posisi"],
    ["03", "Disiplin Tanpa Emosi", "Eksekusi konsisten"],
  ];

  return (
    <Stage>
      <div style={{ width: "100%", textAlign: "center" }}>
        <Pill label="AETHER ENGINE" color={C.goldBright} />
        <Img
          src={staticFile("logo.png")}
          style={{
            width: 170,
            height: 125,
            objectFit: "contain",
            margin: "0 auto 14px",
            filter: "drop-shadow(0 10px 26px rgba(212,175,55,0.35))",
          }}
        />
        <div style={{ ...ts(HF, 44, 800, C.text, { marginBottom: 20 }) }}>
          {isCta ? "Cek detail realistis di bio" : "Fokus satu: sistem disiplin"}
        </div>
        <div style={fx("column", 14, { width: "100%", alignItems: "stretch" })}>
          {items.map(([n, t, s], i) => {
            const on = i < activeCount;
            return (
              <div
                key={n}
                style={{
                  padding: "20px 24px",
                  borderRadius: 20,
                  backgroundColor: C.card,
                  border: `1.5px solid ${on ? C.gold : "rgba(255,255,255,0.1)"}`,
                  ...fx("row", 0, { justifyContent: "space-between" }),
                }}
              >
                <div style={{ textAlign: "left" }}>
                  <div style={ts(HF, 26, 800, on ? C.goldBright : C.text)}>{n} • {t}</div>
                  <div style={ts(BF, 19, 500, C.muted)}>{s}</div>
                </div>
                <span style={ts(HF, 22, 800, on ? C.green : C.muted)}>{on ? "AKTIF ✓" : "LOCK"}</span>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 22, padding: "18px 34px", borderRadius: 999, background: `linear-gradient(135deg, ${C.goldBright}, ${C.gold})`, ...ts(HF, 26, 800, "#101114"), display: "inline-block" }}>
          CEK LINK DI BIO • BERISIKO TINGGI
        </div>
      </div>
    </Stage>
  );
};
