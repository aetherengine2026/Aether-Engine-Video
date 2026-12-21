import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadM } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadI } from "@remotion/google-fonts/Inter";

export const { fontFamily: HF } = loadM("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: BF } = loadI("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });

export const C = {
  bg: "#07080C",
  surface: "rgba(17,20,28,0.88)",
  gold: "#D4AF37",
  goldBright: "#F3DA82",
  goldDark: "#9D7B1D",
  text: "#F5F5F7",
  muted: "#A1A7B5",
  red: "#EF6B6B",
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

const sp = (f: number, fps: number, d = 0, dg = 15, sf = 360) =>
  spring({ frame: Math.max(0, f - d), fps, config: { damping: dg, stiffness: sf, mass: 0.72 } });

const ei = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { ...CL, easing: Easing.bezier(0.16, 1, 0.3, 1) });

const ab = (x: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...x });
const fx = (dir: "row" | "column", gap = 0, extra?: React.CSSProperties): React.CSSProperties =>
  ({ display: "flex", flexDirection: dir, alignItems: "center", gap, ...extra });
const ts = (ff: string, s: number, w: number, c: string, x?: React.CSSProperties): React.CSSProperties =>
  ({ fontFamily: ff, fontSize: s, fontWeight: w, color: c, ...x });

// Transisi ala editor: whip skew + zoom + flash tipis
const CutStage: React.FC<{
  children: React.ReactNode;
  enter?: "left" | "right" | "up" | "punch";
  shakeAt?: number;
}> = ({ children, enter = "punch", shakeAt }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: D } = useVideoConfig();
  const p = sp(f, fps, 0, 14, 420);
  const out = ei(f, Math.max(1, D - 4), D, 1, 0);
  const flash = ei(f, 0, 6, 0.22, 0);

  const skew =
    enter === "left" ? (1 - p) * -7 :
    enter === "right" ? (1 - p) * 7 :
    enter === "up" ? (1 - p) * -4 : 0;

  const tx =
    enter === "left" ? (1 - p) * 90 :
    enter === "right" ? (1 - p) * -90 : 0;

  const ty = enter === "up" ? (1 - p) * 65 : 0;
  const sc = enter === "punch" ? 1.14 - 0.14 * p : 0.94 + 0.06 * p;

  const sh =
    shakeAt !== undefined && f >= shakeAt && f <= shakeAt + 12
      ? Math.sin(f * 3.8) * (12 - (f - shakeAt))
      : 0;

  return (
    <AbsoluteFill style={{ opacity: out, overflow: "hidden" }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `translate3d(${tx + sh}px, ${ty}px, 0) skewX(${skew}deg) scale(${sc})`,
          transformOrigin: "center center",
        }}
      >
        <AbsoluteFill style={fx("column", 0, { padding: "215px 150px 305px 84px", justifyContent: "center" })}>
          {children}
        </AbsoluteFill>
      </div>
      {flash > 0.01 && (
        <div
          style={ab({
            inset: 0,
            background: "radial-gradient(circle, rgba(243,218,130,0.22), transparent 68%)",
            opacity: flash,
            pointerEvents: "none",
          })}
        />
      )}
    </AbsoluteFill>
  );
};

// Multi-layer parallax background + speed lines
export const KineticBg: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const danger = (f >= 330 && f < 706) || (f >= 968 && f < 1237);
  const accent = danger ? C.red : C.gold;

  const lines = Array.from({ length: 10 }, (_, i) => {
    const x = ((i * 118 + f * (5 + (i % 3) * 2)) % 1160) - 80;
    const y = ((i * 191 + (danger ? f * 9 : -f * 4) + 1920) % 1920);
    return { x, y, len: 90 + (i % 4) * 45, op: 0.08 + (i % 3) * 0.05 };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      <div
        style={ab({
          inset: -120,
          backgroundImage:
            "linear-gradient(rgba(212,175,55,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.05) 1px,transparent 1px)",
          backgroundSize: "96px 96px",
          transform: `translate3d(${-(f * 2.2) % 96}px, ${Math.sin(f / 22) * 24}px, 0)`,
        })}
      />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={ab({ inset: 0, pointerEvents: "none" })}>
        <circle
          cx={510 + Math.sin(f / 28) * 65}
          cy={880 + Math.cos(f / 32) * 55}
          r={420 + Math.sin(f / 12) * 24}
          fill="none"
          stroke={accent}
          strokeWidth={1.5}
          strokeDasharray="18 22"
          opacity={0.18}
          transform={`rotate(${f * 0.6} 510 880)`}
        />
        {lines.map((l, i) => (
          <line
            key={i}
            x1={l.x}
            y1={l.y}
            x2={l.x + l.len}
            y2={l.y + (danger ? 26 : -14)}
            stroke={accent}
            strokeWidth={2}
            opacity={l.op}
          />
        ))}
      </svg>
      <div
        style={ab({
          inset: 0,
          background: danger
            ? "radial-gradient(circle at 48% 48%, rgba(239,107,107,0.16), rgba(7,8,12,0.86) 72%)"
            : "radial-gradient(circle at 48% 48%, rgba(212,175,55,0.15), rgba(7,8,12,0.86) 72%)",
        })}
      />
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

// HUD atas + ticker strip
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

  const shift = (f * 5.8) % 520;
  const ticks = ["XAUUSD LIVE", "NFP • CPI • PPI • FOMC", "SPREAD ALERT", "REBATE ACTIVE", "HARD SL LOCK"];

  return (
    <div style={ab({ top: 112, left: 84, right: 150, ...fx("column", 8, { alignItems: "stretch" }) })}>
      <div
        style={{
          height: 58,
          borderRadius: 18,
          backgroundColor: "rgba(11,13,18,0.92)",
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
      <div style={{ height: 26, borderRadius: 10, backgroundColor: "rgba(12,14,20,0.78)", border: "1px solid rgba(255,255,255,0.08)", overflow: "hidden", position: "relative" }}>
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
  const p = sp(f, fps, a, 16, 420);

  return (
    <div style={ab({ bottom: 205, left: 84, right: 150, display: "flex", justifyContent: "center", opacity: Math.min(1, p * 1.4), transform: `translate3d(0,${(1 - p) * 14}px,0)` })}>
      <div style={{ padding: "14px 24px", borderRadius: 18, backgroundColor: "rgba(7,8,12,0.95)", border: "1.5px solid rgba(212,175,55,0.45)", ...ts(HF, 28, 700, C.text, { textAlign: "center", lineHeight: 1.24 }) }}>
        {text}
      </div>
    </div>
  );
};

// ===== ILUSTRASI MOTION GRAPHIC (20 CUT) =====

export const V_Intro: React.FC = () => {
  const f = useCurrentFrame();
  const ring = (f * 3) % 360;
  return (
    <CutStage enter="punch">
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="260" height="260" viewBox="0 0 260 260" style={{ display: "block", margin: "0 auto 14px" }}>
          <circle cx="130" cy="130" r="106" fill="none" stroke="rgba(212,175,55,0.22)" strokeWidth="3" strokeDasharray="14 10" transform={`rotate(${ring} 130 130)`} />
          <circle cx="130" cy="130" r="76" fill="rgba(212,175,55,0.08)" stroke={C.gold} strokeWidth="3" />
          <path d="M98 112 L152 84 L152 176 L98 148 Z" fill={C.goldBright} />
          <path d="M168 104 Q188 130 168 156" fill="none" stroke={C.amber} strokeWidth="6" strokeLinecap="round" />
        </svg>
        <div style={{ ...ts(HF, 84, 800, C.text, { lineHeight: 1.0 }), ...GOLD_TEXT }}>JUJUR AJA</div>
      </div>
    </CutStage>
  );
};

export const V_IBShout: React.FC = () => {
  const f = useCurrentFrame();
  const wave = 1 + 0.14 * Math.sin(f / 2.5);
  return (
    <CutStage enter="left">
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="560" height="220" viewBox="0 0 560 220" style={{ display: "block", margin: "0 auto 12px" }}>
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx="130" cy="110" r={36 + i * 26 * wave} fill="none" stroke={i % 2 === 0 ? C.gold : C.red} strokeWidth="3" opacity={0.65 - i * 0.14} />
          ))}
          <polygon points="85,78 155,48 155,172 85,142" fill={C.goldBright} />
          <rect x="215" y="68" width="300" height="84" rx="22" fill={C.surface} stroke={C.gold} strokeWidth="2.5" />
          <text x="365" y="124" textAnchor="middle" fill={C.goldBright} fontFamily={HF} fontSize="44" fontWeight="800">GAS! GAS!</text>
        </svg>
        <div style={ts(HF, 44, 800, C.text)}>BANYAK IB TERIAK</div>
      </div>
    </CutStage>
  );
};

export const V_NewsGrid: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const list = [["NFP", 0], ["CPI", 28], ["PPI", 56], ["FOMC", 84]] as const;
  return (
    <CutStage enter="up">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, width: "100%" }}>
        {list.map(([name, d], i) => {
          const p = sp(f, fps, d, 14, 400);
          const pulse = 1 + 0.04 * Math.sin(f / 4 + i);
          return (
            <div key={name} style={{ padding: "28px 18px", borderRadius: 24, backgroundColor: C.surface, border: `2px solid ${C.gold}`, textAlign: "center", opacity: p, transform: `scale(${(0.75 + 0.25 * p) * pulse})` }}>
              <svg width="64" height="26" viewBox="0 0 64 26" style={{ display: "block", margin: "0 auto 6px" }}>
                <path d="M2 20 L16 8 L28 22 L42 4 L54 16 L62 6" fill="none" stroke={C.red} strokeWidth="3.5" strokeLinecap="round" />
              </svg>
              <div style={{ ...ts(HF, 50, 800, C.goldBright) }}>{name}</div>
            </div>
          );
        })}
      </div>
    </CutStage>
  );
};

export const V_GampangStamp: React.FC = () => (
  <CutStage enter="punch" shakeAt={2}>
    <div style={{ textAlign: "center" }}>
      <svg width="420" height="160" viewBox="0 0 420 160" style={{ transform: "rotate(-6deg)" }}>
        <rect x="12" y="16" width="396" height="128" rx="22" fill="rgba(239,107,107,0.16)" stroke={C.red} strokeWidth="6" strokeDasharray="16 8" />
        <text x="210" y="98" textAnchor="middle" fill={C.red} fontFamily={HF} fontSize="54" fontWeight="800">&quot;GAMPANG!&quot;?</text>
      </svg>
    </div>
  </CutStage>
);

export const V_SpreadWiden: React.FC = () => {
  const f = useCurrentFrame();
  const jaw = ei(f, 0, 75, 16, 118);
  const pts = Math.round(ei(f, 0, 75, 12, 168));
  return (
    <CutStage enter="right" shakeAt={30}>
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="660" height="320" viewBox="0 0 660 320" style={{ display: "block", margin: "0 auto" }}>
          <rect x="20" y="20" width="620" height="280" rx="26" fill={C.surface} stroke="rgba(239,107,107,0.5)" strokeWidth="2" />
          <line x1="40" y1={160 - jaw} x2="620" y2={160 - jaw} stroke={C.green} strokeWidth="4" />
          <line x1="40" y1={160 + jaw} x2="620" y2={160 + jaw} stroke={C.red} strokeWidth="4" />
          <rect x="40" y={160 - jaw} width="580" height={jaw * 2} fill="rgba(239,107,107,0.18)" />
          <text x="330" y="176" textAnchor="middle" fill={C.text} fontFamily={HF} fontSize="48" fontWeight="800">SPREAD {pts} PTS</text>
        </svg>
      </div>
    </CutStage>
  );
};

export const V_CandleWhip: React.FC = () => {
  const f = useCurrentFrame();
  const prog = ei(f, 0, 125, 0, 100);
  const candles = [
    [60, 160, 110, C.green],
    [130, 120, 240, C.red],
    [200, 230, 45, C.green],
    [270, 55, 285, C.red],
    [340, 270, 70, C.green],
    [410, 80, 260, C.red],
    [480, 245, 115, C.green],
    [550, 120, 230, C.red],
  ] as const;

  return (
    <CutStage enter="punch" shakeAt={20}>
      <div style={{ width: "100%" }}>
        <svg width="660" height="360" viewBox="0 0 660 360" style={{ display: "block", margin: "0 auto" }}>
          <rect x="16" y="16" width="628" height="328" rx="26" fill={C.surface} stroke="rgba(239,107,107,0.5)" strokeWidth="2" />
          {candles.map(([x, y1, y2, col], i) => {
            const show = ei(f, i * 12, i * 12 + 18, 0, 1);
            return (
              <g key={i} opacity={show}>
                <line x1={x} y1={Math.min(y1, y2) - 24} x2={x} y2={Math.max(y1, y2) + 24} stroke={col} strokeWidth="4" />
                <rect x={x - 16} y={Math.min(y1, y2)} width="32" height={Math.max(18, Math.abs(y2 - y1))} rx="4" fill={col} />
              </g>
            );
          })}
          <line x1="30" y1="215" x2="630" y2="125" stroke={C.goldBright} strokeWidth="4" strokeDasharray="10 8" />
          <text x="615" y="114" textAnchor="end" fill={C.goldBright} fontFamily={BF} fontSize="20" fontWeight="800">SLIPPAGE GAP</text>
          <path d="M50 170 L270 60 L340 275 L480 120 L620 220" fill="none" stroke={C.gold} strokeWidth="3" opacity={prog / 100} />
        </svg>
      </div>
    </CutStage>
  );
};

export const V_LotGede: React.FC = () => {
  const f = useCurrentFrame();
  const angle = ei(f, 0, 70, -8, 22);
  const lot = ei(f, 0, 70, 0.5, 10.0).toFixed(1);
  return (
    <CutStage enter="left">
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="560" height="240" viewBox="0 0 560 240" style={{ display: "block", margin: "0 auto" }}>
          <line x1="70" y1="195" x2="490" y2="195" stroke="rgba(255,255,255,0.22)" strokeWidth="6" strokeLinecap="round" />
          <polygon points="280,115 250,195 310,195" fill={C.gold} />
          <g transform={`rotate(${angle} 280 115)`}>
            <line x1="65" y1="115" x2="495" y2="115" stroke={C.goldBright} strokeWidth="8" strokeLinecap="round" />
            <circle cx="495" cy="145" r="28" fill={C.red} />
          </g>
        </svg>
        <div style={{ ...ts(HF, 76, 800, C.text) }}>{lot} LOT</div>
      </div>
    </CutStage>
  );
};

export const V_Bahaya: React.FC = () => (
  <CutStage enter="punch" shakeAt={0}>
    <div style={{ width: "100%", textAlign: "center" }}>
      <svg width="520" height="220" viewBox="0 0 520 220" style={{ display: "block", margin: "0 auto" }}>
        <polygon points="260,18 480,198 40,198" fill="rgba(239,107,107,0.18)" stroke={C.red} strokeWidth="6" />
        <text x="260" y="168" textAnchor="middle" fill={C.text} fontFamily={HF} fontSize="54" fontWeight="800">BAHAYA</text>
      </svg>
      <div style={{ ...ts(BF, 24, 800, C.red, { marginTop: 10, letterSpacing: 2 }) }}>MARGIN CALL / STOP OUT</div>
    </div>
  </CutStage>
);

export const V_BlueRed: React.FC = () => {
  const f = useCurrentFrame();
  const flow = (f * 12) % 60;
  return (
    <CutStage enter="up">
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="660" height="320" viewBox="0 0 660 320" style={{ display: "block", margin: "0 auto" }}>
          <rect x="40" y="30" width="230" height="105" rx="22" fill="rgba(96,165,250,0.18)" stroke={C.blue} strokeWidth="3" />
          <text x="155" y="94" textAnchor="middle" fill={C.blue} fontFamily={HF} fontSize="38" fontWeight="800">BIRU</text>
          <rect x="390" y="30" width="230" height="105" rx="22" fill="rgba(239,107,107,0.18)" stroke={C.red} strokeWidth="3" />
          <text x="505" y="94" textAnchor="middle" fill={C.red} fontFamily={HF} fontSize="38" fontWeight="800">MERAH</text>
          <path d="M155 135 L155 215 L330 215 L330 265" fill="none" stroke={C.gold} strokeWidth="10" strokeDasharray="16 14" strokeDashoffset={-flow} />
          <path d="M505 135 L505 215 L330 215" fill="none" stroke={C.gold} strokeWidth="10" strokeDasharray="16 14" strokeDashoffset={-flow} />
          <rect x="190" y="255" width="280" height="52" rx="16" fill={C.gold} />
          <text x="330" y="290" textAnchor="middle" fill="#07080C" fontFamily={HF} fontSize="24" fontWeight="800">REBATE IB MASUK</text>
        </svg>
      </div>
    </CutStage>
  );
};

export const V_RebateFlow: React.FC = () => {
  const f = useCurrentFrame();
  const rebate = Math.round(ei(f, 0, 118, 320, 5840));
  const fill = ei(f, 0, 118, 12, 92);
  return (
    <CutStage enter="right">
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="560" height="240" viewBox="0 0 560 240" style={{ display: "block", margin: "0 auto 10px" }}>
          <rect x="150" y="24" width="260" height="192" rx="26" fill={C.surface} stroke={C.gold} strokeWidth="4" />
          <rect x="160" y={206 - fill * 1.65} width="240" height={fill * 1.65} rx="18" fill="rgba(212,175,55,0.28)" />
          <text x="280" y="132" textAnchor="middle" fill={C.goldBright} fontFamily={HF} fontSize="54" fontWeight="800">+${rebate}</text>
        </svg>
        <div style={ts(BF, 22, 800, C.green)}>TANGKI KOMISI TERISI TERUS</div>
      </div>
    </CutStage>
  );
};

export const V_Overtrade: React.FC = () => {
  const f = useCurrentFrame();
  const rot = f * 8;
  const count = Math.round(ei(f, 0, 56, 3, 29));
  return (
    <CutStage enter="left">
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="240" height="240" viewBox="0 0 240 240" style={{ display: "block", margin: "0 auto 8px" }}>
          <circle cx="120" cy="120" r="88" fill="none" stroke={C.red} strokeWidth="10" strokeDasharray="110 38" transform={`rotate(${rot} 120 120)`} />
          <text x="120" y="136" textAnchor="middle" fill={C.text} fontFamily={HF} fontSize="48" fontWeight="800">{count}x</text>
        </svg>
        <div style={ts(BF, 24, 800, C.red)}>OVERTRADE LOOP</div>
      </div>
    </CutStage>
  );
};

export const V_KomisiTebal: React.FC = () => {
  const f = useCurrentFrame();
  const h = ei(f, 0, 62, 40, 210);
  return (
    <CutStage enter="up">
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="560" height="250" viewBox="0 0 560 250" style={{ display: "block", margin: "0 auto" }}>
          {[0, 1, 2, 3, 4].map((i) => {
            const bh = Math.min(220, 35 + i * 38 * (h / 210));
            return <rect key={i} x={70 + i * 92} y={235 - bh} width="64" height={bh} rx="12" fill={i === 4 ? C.goldBright : C.gold} opacity={0.45 + i * 0.14} />;
          })}
        </svg>
        <div style={{ ...ts(HF, 38, 800, C.goldBright, { marginTop: 8 }), ...GOLD_TEXT }}>KOMISI MAKIN TEBAL</div>
      </div>
    </CutStage>
  );
};

export const V_WarningExtrem: React.FC = () => (
  <CutStage enter="punch" shakeAt={8}>
    <div style={{ width: "100%", textAlign: "center" }}>
      <svg width="620" height="210" viewBox="0 0 620 210" style={{ display: "block", margin: "0 auto" }}>
        <rect x="20" y="20" width="580" height="170" rx="26" fill="rgba(239,107,107,0.14)" stroke={C.red} strokeWidth="4" />
        <path d="M50 105 L140 105 L175 45 L215 165 L255 55 L295 150 L335 105 L570 105" fill="none" stroke={C.amber} strokeWidth="6" strokeLinecap="round" />
      </svg>
      <div style={{ ...ts(HF, 38, 800, C.text, { marginTop: 14 }) }}>VOLATILITAS EKSTREM</div>
    </div>
  </CutStage>
);

export const V_NotRamean: React.FC = () => (
  <CutStage enter="left">
    <div style={{ width: "100%", textAlign: "center" }}>
      <svg width="240" height="240" viewBox="0 0 240 240" style={{ display: "block", margin: "0 auto 10px" }}>
        <circle cx="120" cy="120" r="94" fill="rgba(239,107,107,0.15)" stroke={C.red} strokeWidth="8" />
        <line x1="72" y1="72" x2="168" y2="168" stroke={C.red} strokeWidth="14" strokeLinecap="round" />
        <line x1="168" y1="72" x2="72" y2="168" stroke={C.red} strokeWidth="14" strokeLinecap="round" />
      </svg>
      <div style={ts(HF, 46, 800, C.red)}>BUKAN IKUT RAMEAN</div>
    </div>
  </CutStage>
);

export const V_RuleControl: React.FC = () => (
  <CutStage enter="right">
    <div style={{ width: "100%", textAlign: "center" }}>
      <svg width="240" height="240" viewBox="0 0 240 240" style={{ display: "block", margin: "0 auto 10px" }}>
        <path d="M120 26 L204 64 V128 C204 176 168 208 120 222 C72 208 36 176 36 128 V64 Z" fill="rgba(52,211,153,0.16)" stroke={C.green} strokeWidth="8" />
        <path d="M78 124 L108 154 L166 96" fill="none" stroke={C.green} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={ts(HF, 44, 800, C.green)}>ATURAN TERKONTROL</div>
    </div>
  </CutStage>
);

export const V_AetherIntro: React.FC = () => (
  <CutStage enter="punch">
    <div style={{ width: "100%", textAlign: "center", padding: 34, borderRadius: 30, backgroundColor: C.surface, border: `2.5px solid ${C.gold}` }}>
      <div style={{ ...ts(HF, 56, 800, C.goldBright), ...GOLD_TEXT }}>AETHER ENGINE</div>
      <div style={ts(BF, 24, 700, C.text, { marginTop: 12 })}>Bukan jual mimpi profit instan</div>
    </div>
  </CutStage>
);

export const V_FocusOne: React.FC = () => (
  <CutStage enter="left">
    <div style={{ width: "100%", padding: 34, borderRadius: 28, backgroundColor: C.surface, border: `2.5px solid ${C.gold}`, ...fx("row", 22) }}>
      <div style={{ ...ts(HF, 54, 800, "#07080C"), padding: "12px 22px", borderRadius: 18, backgroundColor: C.gold }}>01</div>
      <div style={ts(HF, 44, 800, C.text)}>ATURAN JELAS</div>
    </div>
  </CutStage>
);

export const V_HardSL: React.FC = () => (
  <CutStage enter="right">
    <div style={{ width: "100%", ...fx("column", 16, { alignItems: "stretch" }) }}>
      <div style={{ padding: "24px 28px", borderRadius: 24, backgroundColor: C.surface, border: `2.5px solid ${C.green}`, ...ts(HF, 36, 800, C.green) }}>🔒 HARD STOP LOSS</div>
      <div style={{ padding: "24px 28px", borderRadius: 24, backgroundColor: C.surface, border: `2.5px solid ${C.gold}`, ...ts(HF, 36, 800, C.goldBright) }}>🎯 DISIPLIN TANPA EMOSI</div>
    </div>
  </CutStage>
);

export const V_Disclaimer: React.FC = () => (
  <CutStage enter="punch" shakeAt={0}>
    <div style={{ width: "100%", padding: 36, borderRadius: 28, backgroundColor: "rgba(239,107,107,0.16)", border: `3px solid ${C.red}`, textAlign: "center" }}>
      <div style={ts(HF, 42, 800, C.red)}>⚠ TRADING BERISIKO TINGGI</div>
    </div>
  </CutStage>
);

export const V_CtaBio: React.FC = () => {
  const f = useCurrentFrame();
  const orbit = f * 2.2;
  const pulse = 1 + Math.sin(f / 6) * 0.03;
  return (
    <CutStage enter="punch">
      <div style={{ width: "100%", textAlign: "center" }}>
        <div style={{ position: "relative", width: 290, height: 240, margin: "0 auto 16px" }}>
          <svg width="290" height="240" viewBox="0 0 290 240" style={ab({ inset: 0 })}>
            <ellipse cx="145" cy="120" rx="126" ry="96" fill="none" stroke={C.gold} strokeWidth="2.5" strokeDasharray="16 12" opacity="0.55" transform={`rotate(${orbit} 145 120)`} />
          </svg>
          <Img src={staticFile("logo.png")} style={{ width: 290, height: 240, objectFit: "contain", position: "relative", filter: "drop-shadow(0 14px 36px rgba(212,175,55,.45))" }} />
        </div>
        <div style={{ padding: "20px 42px", borderRadius: 999, background: `linear-gradient(135deg,${C.goldBright},${C.gold} 55%,${C.goldDark})`, ...ts(HF, 30, 800, "#07080C"), display: "inline-block", transform: `scale(${pulse})` }}>
          CEK LINK DI BIO →
        </div>
      </div>
    </CutStage>
  );
};
