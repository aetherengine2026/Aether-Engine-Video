import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadM } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadI } from "@remotion/google-fonts/Inter";

export const { fontFamily: HF } = loadM("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: BF } = loadI("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });

export const C = {
  bg: "#08090D",
  surface: "rgba(18,20,28,0.94)",
  surface2: "rgba(11,13,18,0.92)",
  gold: "#D4AF37",
  goldBright: "#F3DA82",
  goldDark: "#9D7B1D",
  text: "#F5F5F7",
  muted: "#A1A7B5",
  red: "#EF6B6B",
  redBg: "rgba(239,107,107,0.17)",
  redBd: "rgba(239,107,107,0.58)",
  amber: "#F0A84B",
  green: "#34D399",
  blue: "#60A5FA",
};

export const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const GOLD_TEXT: React.CSSProperties = {
  backgroundImage: `linear-gradient(135deg,${C.goldBright},${C.gold} 52%,${C.goldDark})`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: C.gold,
};

const sp = (f: number, fps: number, d = 0, dg = 18, sf = 340) =>
  spring({ frame: Math.max(0, f - d), fps, config: { damping: dg, stiffness: sf, mass: 0.78 } });

const ei = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { ...CL, easing: Easing.bezier(0.22, 1, 0.36, 1) });

const ab = (x: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...x });
const fx = (dir: "row" | "column", gap = 0, extra?: React.CSSProperties): React.CSSProperties =>
  ({ display: "flex", flexDirection: dir, alignItems: "center", gap, ...extra });
const ts = (ff: string, s: number, w: number, c: string, x?: React.CSSProperties): React.CSSProperties =>
  ({ fontFamily: ff, fontSize: s, fontWeight: w, color: c, ...x });

// Transisi cepat: snap-in + micro-zoom + fast-out
export const SnapWrap: React.FC<{ children: React.ReactNode; dir?: "up" | "left" | "right" | "zoom" }> = ({
  children,
  dir = "up",
}) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: D } = useVideoConfig();
  const p = sp(f, fps, 0, 16, 360);
  const out = ei(f, Math.max(1, D - 5), D, 1, 0);
  const tx = dir === "left" ? (1 - p) * 60 : dir === "right" ? (1 - p) * -60 : 0;
  const ty = dir === "up" ? (1 - p) * 34 : 0;
  const sc = dir === "zoom" ? 0.88 + 0.12 * p : 0.96 + 0.04 * p;

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(1, p * 1.4) * out,
        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${sc})`,
      }}
    >
      <AbsoluteFill style={fx("column", 0, { padding: "215px 150px 305px 84px", justifyContent: "center" })}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Background kinetik cepat + partikel + scanline + progress bar
export const KineticBg: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const drift = (f * 3.8) % 96;
  const scanY = (f * 11) % 1920;
  const danger = (f >= 330 && f < 706) || (f >= 968 && f < 1237);
  const pulse = 0.5 + 0.5 * Math.sin(f / 6);

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      <div
        style={ab({
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(212,175,55,.065) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.065) 1px,transparent 1px)",
          backgroundSize: "96px 96px",
          transform: `translate3d(${-drift}px, ${Math.sin(f / 26) * 20}px, 0)`,
        })}
      />
      <div
        style={ab({
          width: 980,
          height: 980,
          borderRadius: "50%",
          top: 240 + Math.cos(f / 34) * 38,
          left: 50 + Math.sin(f / 30) * 42,
          opacity: 0.16 + pulse * 0.1,
          background: danger
            ? "radial-gradient(circle,rgba(239,107,107,.62),transparent 70%)"
            : "radial-gradient(circle,rgba(212,175,55,.6),transparent 70%)",
        })}
      />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={ab({ inset: 0, pointerEvents: "none" })}>
        <line x1={0} y1={scanY} x2={1080} y2={scanY} stroke="rgba(212,175,55,0.12)" strokeWidth={2.5} />
      </svg>
      <div style={ab({ top: 0, left: 0, right: 0, height: 8, backgroundColor: "rgba(255,255,255,.08)" })}>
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

// HUD atas ringkas + ticker berjalan cepat
export const HudBar: React.FC = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: D } = useVideoConfig();
  const sec = Math.min(63, Math.floor(f / fps));
  const tot = Math.floor(D / fps);
  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const [label, col] =
    f < 330 ? ["HOOK • NEWS", C.gold] :
    f < 706 ? ["DANGER • SPIKE", C.red] :
    f < 1094 ? ["REBATE • IB", C.amber] :
    f < 1434 ? ["WARNING • RISK", C.red] :
    f < 1717 ? ["AETHER ENGINE", C.green] : ["LINK BIO", C.goldBright];

  const shift = (f * 5.2) % 520;
  const ticks = ["XAUUSD LIVE", "NFP • CPI • PPI • FOMC", "SPREAD ALERT", "REBATE ACTIVE", "HARD SL LOCK"];

  return (
    <div style={ab({ top: 112, left: 84, right: 150, ...fx("column", 8, { alignItems: "stretch" }) })}>
      <div
        style={{
          height: 58,
          borderRadius: 18,
          backgroundColor: C.surface2,
          border: `1.5px solid ${col}55`,
          padding: "0 20px",
          ...fx("row", 0, { justifyContent: "space-between" }),
        }}
      >
        <div style={fx("row", 8)}>
          <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: col, transform: `scale(${0.8 + 0.35 * Math.sin(f / 4)})` }} />
          <span style={ts(HF, 20, 800, C.text)}>XAUUSD</span>
        </div>
        <span style={ts(BF, 17, 800, col, { letterSpacing: 1.4 })}>{label}</span>
        <span style={ts(BF, 17, 600, C.muted)}>{fmt(sec)}/{fmt(tot)}</span>
      </div>
      <div style={{ height: 26, borderRadius: 10, backgroundColor: "rgba(12,14,20,0.75)", border: "1px solid rgba(255,255,255,0.08)", overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", top: 4, left: -shift, ...fx("row", 26), whiteSpace: "nowrap" }}>
          {[...ticks, ...ticks, ...ticks].map((t, i) => (
            <span key={i} style={ts(BF, 12, 800, i % 2 === 0 ? C.gold : C.muted)}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

// 21 Cue persis dari subtitles.srt milikmu (30fps)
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

export const SyncCaption: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hit = SRT_CUES.find(([a, b]) => f >= a && f <= b + 6);
  if (!hit) return null;
  const [a, , text] = hit;
  const p = sp(f, fps, a, 16, 400);

  return (
    <div style={ab({ bottom: 205, left: 84, right: 150, display: "flex", justifyContent: "center", opacity: Math.min(1, p * 1.4), transform: `translate3d(0,${(1 - p) * 14}px,0)` })}>
      <div style={{ padding: "14px 24px", borderRadius: 18, backgroundColor: "rgba(8,9,13,0.95)", border: "1.5px solid rgba(212,175,55,0.44)", ...ts(HF, 28, 700, C.text, { textAlign: "center", lineHeight: 1.24 }) }}>
        {text}
      </div>
    </div>
  );
};

// ===== VISUAL CEPAT PER BLOK SRT =====

export const V_Intro: React.FC = () => (
  <SnapWrap dir="zoom">
    <div style={{ width: "100%", textAlign: "center" }}>
      <div style={{ ...ts(BF, 22, 800, C.amber, { letterSpacing: 3, marginBottom: 14 }) }}>REALITA TRADING</div>
      <div style={{ ...ts(HF, 94, 800, C.text, { lineHeight: 1.0 }), ...GOLD_TEXT }}>JUJUR AJA</div>
    </div>
  </SnapWrap>
);

export const V_IBShout: React.FC = () => (
  <SnapWrap dir="left">
    <div style={{ width: "100%", padding: 30, borderRadius: 28, backgroundColor: C.surface, border: `2px solid ${C.gold}66`, textAlign: "center" }}>
      <div style={ts(BF, 20, 800, C.gold, { letterSpacing: 2 })}>POLA KLASIK</div>
      <div style={{ ...ts(HF, 56, 800, C.text, { marginTop: 10, lineHeight: 1.12 }) }}>BANYAK IB<br /><span style={GOLD_TEXT}>TERIAK &quot;GAS!&quot;</span></div>
    </div>
  </SnapWrap>
);

export const V_NewsGrid: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const list = [["NFP", 0], ["CPI", 30], ["PPI", 60], ["FOMC", 90]] as const;
  return (
    <SnapWrap dir="up">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, width: "100%" }}>
        {list.map(([name, delay]) => {
          const p = sp(f, fps, delay, 14, 380);
          return (
            <div key={name} style={{ padding: "32px 20px", borderRadius: 24, backgroundColor: C.surface, border: `2px solid ${C.gold}`, textAlign: "center", opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
              <div style={{ ...ts(HF, 54, 800, C.goldBright) }}>{name}</div>
              <div style={ts(BF, 17, 700, C.red, { marginTop: 6 })}>HIGH IMPACT</div>
            </div>
          );
        })}
      </div>
    </SnapWrap>
  );
};

export const V_GampangStamp: React.FC = () => (
  <SnapWrap dir="zoom">
    <div style={{ padding: "26px 46px", borderRadius: 24, border: `5px solid ${C.red}`, backgroundColor: C.redBg, transform: "rotate(-6deg)" }}>
      <div style={ts(HF, 76, 800, C.red, { letterSpacing: 2 })}>&quot;GAMPANG!&quot;?</div>
    </div>
  </SnapWrap>
);

export const V_SpreadWiden: React.FC = () => {
  const f = useCurrentFrame();
  const pts = Math.round(ei(f, 0, 70, 12, 168));
  return (
    <SnapWrap dir="right">
      <div style={{ width: "100%", padding: 30, borderRadius: 28, backgroundColor: C.redBg, border: `2px solid ${C.redBd}`, textAlign: "center" }}>
        <div style={ts(BF, 21, 800, C.muted, { letterSpacing: 2 })}>NEWS RILIS • SPREAD MELEBAR</div>
        <div style={{ ...ts(HF, 96, 800, C.red, { margin: "8px 0" }) }}>{pts} PTS</div>
        <div style={{ height: 14, borderRadius: 99, backgroundColor: "rgba(0,0,0,.4)", overflow: "hidden" }}>
          <div style={{ width: `${ei(f, 0, 70, 15, 100)}%`, height: "100%", background: C.red }} />
        </div>
      </div>
    </SnapWrap>
  );
};

export const V_CandleWhip: React.FC = () => {
  const f = useCurrentFrame();
  const prog = ei(f, 0, 115, 0, 100);
  const sh = Math.sin(f * 2.8) * 6;
  return (
    <SnapWrap dir="zoom">
      <div style={{ width: "100%", padding: 22, borderRadius: 28, backgroundColor: C.surface, border: `2px solid ${C.redBd}`, transform: `translateX(${sh}px)` }}>
        <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 10 })}>
          <span style={ts(HF, 22, 800, C.amber)}>SLIPPAGE GILA</span>
          <span style={ts(BF, 18, 800, C.red)}>HITUNGAN DETIK</span>
        </div>
        <svg width="100%" viewBox="0 0 700 320" style={{ display: "block" }}>
          <path d="M10 170 L90 140 L165 230 L240 28 L315 298 L395 55 L480 275 L560 95 L635 245 L690 130" fill="none" stroke={C.goldBright} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 - prog} />
        </svg>
      </div>
    </SnapWrap>
  );
};

export const V_LotGede: React.FC = () => {
  const f = useCurrentFrame();
  const lot = ei(f, 0, 70, 0.5, 10.0).toFixed(1);
  return (
    <SnapWrap dir="left">
      <div style={{ width: "100%", padding: 30, borderRadius: 28, backgroundColor: C.surface, border: `2px solid ${C.amber}`, textAlign: "center" }}>
        <div style={ts(BF, 20, 800, C.amber)}>ASAL KLIK BUY / SELL</div>
        <div style={{ ...ts(HF, 100, 800, C.text, { marginTop: 8 }) }}>{lot} LOT</div>
      </div>
    </SnapWrap>
  );
};

export const V_Bahaya: React.FC = () => (
  <SnapWrap dir="zoom">
    <div style={{ width: "100%", padding: 36, borderRadius: 28, backgroundColor: C.redBg, border: `3px solid ${C.red}`, textAlign: "center" }}>
      <div style={ts(HF, 76, 800, C.red)}>BAHAYA</div>
      <div style={ts(BF, 24, 800, C.text, { marginTop: 8, letterSpacing: 2 })}>STOP OUT / MARGIN CALL</div>
    </div>
  </SnapWrap>
);

export const V_BlueRed: React.FC = () => (
  <SnapWrap dir="up">
    <div style={{ width: "100%", ...fx("row", 16) }}>
      <div style={{ flex: 1, padding: "40px 16px", borderRadius: 26, backgroundColor: "rgba(96,165,250,0.16)", border: `2px solid ${C.blue}`, textAlign: "center" }}>
        <div style={ts(HF, 38, 800, C.blue)}>BIRU</div>
        <div style={ts(BF, 20, 700, C.text, { marginTop: 8 })}>PROFIT</div>
      </div>
      <div style={{ flex: 1, padding: "40px 16px", borderRadius: 26, backgroundColor: C.redBg, border: `2px solid ${C.red}`, textAlign: "center" }}>
        <div style={ts(HF, 38, 800, C.red)}>MERAH</div>
        <div style={ts(BF, 20, 700, C.text, { marginTop: 8 })}>FLOATING / MC</div>
      </div>
    </div>
  </SnapWrap>
);

export const V_RebateFlow: React.FC = () => {
  const f = useCurrentFrame();
  const rebate = Math.round(ei(f, 0, 115, 320, 5840));
  return (
    <SnapWrap dir="right">
      <div style={{ width: "100%", padding: 34, borderRadius: 30, backgroundColor: C.surface, border: `2px solid ${C.gold}`, textAlign: "center" }}>
        <div style={ts(BF, 20, 800, C.muted, { letterSpacing: 2 })}>REBATE IB TETAP JALAN</div>
        <div style={{ ...ts(HF, 94, 800, C.gold, { margin: "10px 0" }), ...GOLD_TEXT }}>+${rebate}</div>
        <div style={ts(BF, 20, 800, C.green)}>✓ MASUK KANTONG MEREKA</div>
      </div>
    </SnapWrap>
  );
};

export const V_Overtrade: React.FC = () => {
  const f = useCurrentFrame();
  const count = Math.round(ei(f, 0, 55, 3, 29));
  return (
    <SnapWrap dir="left">
      <div style={{ width: "100%", padding: 30, borderRadius: 28, backgroundColor: C.redBg, border: `2px solid ${C.redBd}`, textAlign: "center" }}>
        <div style={ts(BF, 20, 800, C.red)}>OVERTRADE PAS NEWS</div>
        <div style={ts(HF, 96, 800, C.text)}>{count}x</div>
      </div>
    </SnapWrap>
  );
};

export const V_KomisiTebal: React.FC = () => {
  const f = useCurrentFrame();
  const pct = ei(f, 0, 60, 20, 100);
  return (
    <SnapWrap dir="up">
      <div style={{ width: "100%", padding: 32, borderRadius: 28, backgroundColor: C.surface, border: `2px solid ${C.gold}`, textAlign: "center" }}>
        <div style={{ ...ts(HF, 44, 800, C.goldBright, { marginBottom: 18 }), ...GOLD_TEXT }}>KOMISI MAKIN TEBAL</div>
        <div style={{ height: 26, borderRadius: 99, backgroundColor: "rgba(255,255,255,.1)", overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: `linear-gradient(90deg,${C.goldDark},${C.gold},${C.goldBright})` }} />
        </div>
      </div>
    </SnapWrap>
  );
};

export const V_WarningExtrem: React.FC = () => (
  <SnapWrap dir="zoom">
    <div style={{ width: "100%", padding: 34, borderRadius: 28, backgroundColor: C.surface, border: `2px solid ${C.red}`, textAlign: "center" }}>
      <div style={ts(HF, 46, 800, C.red)}>HATI-HATI AJAKAN ENTRY</div>
      <div style={ts(BF, 24, 700, C.amber, { marginTop: 10 })}>VOLATILITAS EKSTREM</div>
    </div>
  </SnapWrap>
);

export const V_NotRamean: React.FC = () => (
  <SnapWrap dir="left">
    <div style={{ width: "100%", padding: 32, borderRadius: 28, backgroundColor: C.redBg, border: `2px solid ${C.redBd}`, textAlign: "center" }}>
      <div style={ts(HF, 50, 800, C.red)}>✕ BUKAN IKUT RAMEAN</div>
      <div style={ts(BF, 22, 600, C.muted, { marginTop: 8 })}>FOMO saat news = jebakan</div>
    </div>
  </SnapWrap>
);

export const V_RuleControl: React.FC = () => (
  <SnapWrap dir="right">
    <div style={{ width: "100%", padding: 32, borderRadius: 28, backgroundColor: C.surface, border: `2px solid ${C.green}`, textAlign: "center" }}>
      <div style={ts(HF, 48, 800, C.green)}>✓ ATURAN &amp; RISIKO</div>
      <div style={ts(BF, 24, 700, C.text, { marginTop: 8 })}>TETAP TERKONTROL</div>
    </div>
  </SnapWrap>
);

export const V_AetherIntro: React.FC = () => (
  <SnapWrap dir="zoom">
    <div style={{ width: "100%", padding: 32, borderRadius: 28, backgroundColor: C.surface, border: `2px solid ${C.gold}`, textAlign: "center" }}>
      <div style={{ ...ts(HF, 54, 800, C.goldBright), ...GOLD_TEXT }}>AETHER ENGINE</div>
      <div style={ts(BF, 23, 700, C.text, { marginTop: 12 })}>✕ Tidak jual mimpi profit instan</div>
    </div>
  </SnapWrap>
);

export const V_FocusOne: React.FC = () => (
  <SnapWrap dir="left">
    <div style={{ width: "100%", padding: 30, borderRadius: 26, backgroundColor: C.surface, border: `2px solid ${C.gold}66`, ...fx("row", 18) }}>
      <div style={{ ...ts(HF, 42, 800, C.gold), padding: "10px 18px", borderRadius: 14, backgroundColor: "rgba(212,175,55,0.16)" }}>01</div>
      <div style={ts(HF, 42, 800, C.text)}>ATURAN JELAS</div>
    </div>
  </SnapWrap>
);

export const V_HardSL: React.FC = () => (
  <SnapWrap dir="right">
    <div style={{ width: "100%", ...fx("column", 14, { alignItems: "stretch" }) }}>
      <div style={{ padding: "22px 26px", borderRadius: 22, backgroundColor: C.surface, border: `2px solid ${C.green}`, ...ts(HF, 34, 800, C.green) }}>✓ HARD STOP LOSS</div>
      <div style={{ padding: "22px 26px", borderRadius: 22, backgroundColor: C.surface, border: `2px solid ${C.gold}`, ...ts(HF, 34, 800, C.goldBright) }}>✓ DISIPLIN TANPA EMOSI</div>
    </div>
  </SnapWrap>
);

export const V_Disclaimer: React.FC = () => (
  <SnapWrap dir="zoom">
    <div style={{ width: "100%", padding: 32, borderRadius: 26, backgroundColor: C.redBg, border: `2px solid ${C.red}`, textAlign: "center" }}>
      <div style={ts(HF, 40, 800, C.red)}>⚠ TRADING BERISIKO TINGGI</div>
    </div>
  </SnapWrap>
);

export const V_CtaBio: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = 1 + Math.sin(f / 5) * 0.04;
  return (
    <SnapWrap dir="zoom">
      <div style={{ width: "100%", textAlign: "center" }}>
        <Img src={staticFile("logo.png")} style={{ width: 310, height: 220, objectFit: "contain", filter: "drop-shadow(0 14px 36px rgba(212,175,55,.4))" }} />
        <div style={{ marginTop: 22, padding: "20px 40px", borderRadius: 999, background: `linear-gradient(135deg,${C.goldBright},${C.gold} 55%,${C.goldDark})`, ...ts(HF, 30, 800, "#090A0E"), display: "inline-block", transform: `scale(${pulse})` }}>
          CEK LINK DI BIO →
        </div>
      </div>
    </SnapWrap>
  );
};
