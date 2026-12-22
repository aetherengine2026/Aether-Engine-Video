import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadM } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadI } from "@remotion/google-fonts/Inter";

export const { fontFamily: HF } = loadM("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: BF } = loadI("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });

export const C = {
  bg: "#07080C",
  surface: "rgba(17,20,28,0.90)",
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

const sp = (f: number, fps: number, d = 0, dg = 15, sf = 390) =>
  spring({ frame: Math.max(0, f - d), fps, config: { damping: dg, stiffness: sf, mass: 0.68 } });

const ei = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { ...CL, easing: Easing.bezier(0.16, 1, 0.3, 1) });

const ab = (x: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...x });
const fx = (dir: "row" | "column", gap = 0, extra?: React.CSSProperties): React.CSSProperties =>
  ({ display: "flex", flexDirection: dir, alignItems: "center", gap, ...extra });
const ts = (ff: string, s: number, w: number, c: string, x?: React.CSSProperties): React.CSSProperties =>
  ({ fontFamily: ff, fontSize: s, fontWeight: w, color: c, ...x });

// Corner HUD brackets untuk mengisi ruang kosong di sekitar ilustrasi
const CornerTicks: React.FC<{ color?: string }> = ({ color = C.gold }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={ab({ inset: 0, pointerEvents: "none", opacity: 0.35 })}>
    <path d="M68 230 H112 M68 230 V274" stroke={color} strokeWidth="2.5" fill="none" />
    <path d="M926 230 H882 M926 230 V274" stroke={color} strokeWidth="2.5" fill="none" />
    <path d="M68 1280 H112 M68 1280 V1236" stroke={color} strokeWidth="2.5" fill="none" />
    <path d="M926 1280 H882 M926 1280 V1236" stroke={color} strokeWidth="2.5" fill="none" />
  </svg>
);

// Transisi ala editor: whip skew + zoom + flash tipis
const CutStage: React.FC<{
  children: React.ReactNode;
  enter?: "left" | "right" | "up" | "punch";
  shakeAt?: number;
  accent?: string;
}> = ({ children, enter = "punch", shakeAt, accent = C.gold }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: D } = useVideoConfig();
  const p = sp(f, fps, 0, 14, 440);
  const out = ei(f, Math.max(1, D - 3), D, 1, 0);
  const flash = ei(f, 0, 4, 0.24, 0);

  const skew =
    enter === "left" ? (1 - p) * -7 :
    enter === "right" ? (1 - p) * 7 :
    enter === "up" ? (1 - p) * -4 : 0;

  const tx =
    enter === "left" ? (1 - p) * 95 :
    enter === "right" ? (1 - p) * -95 : 0;

  const ty = enter === "up" ? (1 - p) * 65 : 0;
  const sc = enter === "punch" ? 1.15 - 0.15 * p : 0.94 + 0.06 * p;

  const sh =
    shakeAt !== undefined && f >= shakeAt && f <= shakeAt + 10
      ? Math.sin(f * 4.1) * (11 - (f - shakeAt))
      : 0;

  return (
    <AbsoluteFill style={{ opacity: out, overflow: "hidden" }}>
      <CornerTicks color={accent} />
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `translate3d(${tx + sh}px, ${ty}px, 0) skewX(${skew}deg) scale(${sc})`,
          transformOrigin: "center center",
        }}
      >
        <AbsoluteFill style={fx("column", 0, { padding: "210px 150px 470px 84px", justifyContent: "center" })}>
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

  const lines = Array.from({ length: 12 }, (_, i) => {
    const x = ((i * 114 + f * (5.5 + (i % 3) * 2.2)) % 1160) - 80;
    const y = ((i * 175 + (danger ? f * 9.5 : -f * 4.5) + 1920) % 1920);
    return { x, y, len: 95 + (i % 4) * 48, op: 0.08 + (i % 3) * 0.05 };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      <div
        style={ab({
          inset: -120,
          backgroundImage:
            "linear-gradient(rgba(212,175,55,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.055) 1px,transparent 1px)",
          backgroundSize: "96px 96px",
          transform: `translate3d(${-(f * 2.5) % 96}px, ${Math.sin(f / 20) * 26}px, 0)`,
        })}
      />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={ab({ inset: 0, pointerEvents: "none" })}>
        <circle
          cx={505 + Math.sin(f / 24) * 70}
          cy={820 + Math.cos(f / 28) * 60}
          r={410 + Math.sin(f / 10) * 26}
          fill="none"
          stroke={accent}
          strokeWidth={1.6}
          strokeDasharray="18 22"
          opacity={0.2}
          transform={`rotate(${f * 0.75} 505 820)`}
        />
        {lines.map((l, i) => (
          <line
            key={i}
            x1={l.x}
            y1={l.y}
            x2={l.x + l.len}
            y2={l.y + (danger ? 28 : -16)}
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
            ? "radial-gradient(circle at 48% 45%, rgba(239,107,107,0.17), rgba(7,8,12,0.88) 72%)"
            : "radial-gradient(circle at 48% 45%, rgba(212,175,55,0.16), rgba(7,8,12,0.88) 72%)",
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

  const shift = (f * 6.2) % 520;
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

// Subtitle bergerak per kata (word-by-word highlight + pop), posisi dinaikkan ke bottom: 365
export const SyncCaption: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hit = SRT_CUES.find(([a, b]) => f >= a && f <= b + 5);
  if (!hit) return null;
  const [a, b, text] = hit;
  const words = text.split(/\s+/).filter(Boolean);
  const span = Math.max(1, b - a);
  const step = span / words.length;
  const activeIdx = Math.min(words.length - 1, Math.max(0, Math.floor((f - a) / step)));
  const boxPop = sp(f, fps, a, 16, 440);

  return (
    <div
      style={ab({
        bottom: 365,
        left: 84,
        right: 150,
        display: "flex",
        justifyContent: "center",
        opacity: Math.min(1, boxPop * 1.4),
        transform: `translate3d(0,${(1 - boxPop) * 14}px,0)`,
      })}
    >
      <div
        style={{
          padding: "14px 24px",
          borderRadius: 18,
          backgroundColor: "rgba(7,8,12,0.95)",
          border: "1.5px solid rgba(212,175,55,0.48)",
          ...fx("row", 8, { flexWrap: "wrap", justifyContent: "center", maxWidth: 840 }),
        }}
      >
        {words.map((w, i) => {
          const wStart = a + i * step;
          const isActive = i === activeIdx;
          const isPast = i < activeIdx;
          const wPop = sp(f, fps, wStart, 12, 520);
          return (
            <span
              key={`${a}-${i}`}
              style={{
                ...ts(HF, 29, 800, isActive ? C.goldBright : isPast ? C.text : "rgba(245,245,247,0.45)", {
                  lineHeight: 1.22,
                  padding: isActive ? "2px 8px" : "2px 2px",
                  borderRadius: 8,
                  backgroundColor: isActive ? "rgba(212,175,55,0.22)" : "transparent",
                  transform: `translate3d(0,${(1 - wPop) * 8}px,0) scale(${isActive ? 1.09 : 1})`,
                  display: "inline-block",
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

// ===== ILUSTRASI MOTION GRAPHIC (21 CUT) =====

export const V_Intro: React.FC = () => {
  const f = useCurrentFrame();
  const ring = (f * 3.5) % 360;
  return (
    <CutStage enter="punch">
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="250" height="250" viewBox="0 0 250 250" style={{ display: "block", margin: "0 auto 12px" }}>
          <circle cx="125" cy="125" r="102" fill="none" stroke="rgba(212,175,55,0.25)" strokeWidth="3" strokeDasharray="14 10" transform={`rotate(${ring} 125 125)`} />
          <circle cx="125" cy="125" r="74" fill="rgba(212,175,55,0.09)" stroke={C.gold} strokeWidth="3" />
          <path d="M94 108 L148 80 L148 170 L94 142 Z" fill={C.goldBright} />
          <path d="M164 100 Q184 125 164 150" fill="none" stroke={C.amber} strokeWidth="6" strokeLinecap="round" />
        </svg>
        <div style={{ ...ts(HF, 80, 800, C.text, { lineHeight: 1.0 }), ...GOLD_TEXT }}>JUJUR AJA</div>
      </div>
    </CutStage>
  );
};

export const V_IBShout: React.FC = () => {
  const f = useCurrentFrame();
  const wave = 1 + 0.16 * Math.sin(f / 2.2);
  return (
    <CutStage enter="left">
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="620" height="230" viewBox="0 0 620 230" style={{ display: "block", margin: "0 auto 10px" }}>
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx="130" cy="115" r={34 + i * 26 * wave} fill="none" stroke={i % 2 === 0 ? C.gold : C.red} strokeWidth="3" opacity={0.65 - i * 0.14} />
          ))}
          <polygon points="86,82 156,50 156,180 86,148" fill={C.goldBright} />
          <rect x="235" y="70" width="340" height="90" rx="22" fill={C.surface} stroke={C.gold} strokeWidth="2.5" />
          <text x="405" y="130" textAnchor="middle" fill={C.goldBright} fontFamily={HF} fontSize="46" fontWeight="800">GAS! GAS!</text>
        </svg>
        <div style={ts(HF, 42, 800, C.text)}>BANYAK IB TERIAK</div>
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
          const p = sp(f, fps, d, 14, 420);
          const pulse = 1 + 0.045 * Math.sin(f / 3.5 + i);
          return (
            <div key={name} style={{ padding: "26px 18px", borderRadius: 24, backgroundColor: C.surface, border: `2px solid ${C.gold}`, textAlign: "center", opacity: p, transform: `scale(${(0.75 + 0.25 * p) * pulse})` }}>
              <svg width="68" height="26" viewBox="0 0 68 26" style={{ display: "block", margin: "0 auto 6px" }}>
                <path d="M2 20 L18 7 L30 22 L44 3 L56 16 L66 5" fill="none" stroke={C.red} strokeWidth="3.5" strokeLinecap="round" />
              </svg>
              <div style={{ ...ts(HF, 48, 800, C.goldBright) }}>{name}</div>
            </div>
          );
        })}
      </div>
    </CutStage>
  );
};

export const V_GampangStamp: React.FC = () => (
  <CutStage enter="punch" shakeAt={2} accent={C.red}>
    <div style={{ textAlign: "center" }}>
      <svg width="440" height="164" viewBox="0 0 440 164" style={{ transform: "rotate(-6deg)" }}>
        <rect x="12" y="16" width="416" height="132" rx="22" fill="rgba(239,107,107,0.18)" stroke={C.red} strokeWidth="6" strokeDasharray="16 8" />
        <text x="220" y="100" textAnchor="middle" fill={C.red} fontFamily={HF} fontSize="54" fontWeight="800">&quot;GAMPANG!&quot;?</text>
      </svg>
    </div>
  </CutStage>
);

export const V_SpreadWiden: React.FC = () => {
  const f = useCurrentFrame();
  const jaw = ei(f, 0, 75, 16, 118);
  const pts = Math.round(ei(f, 0, 75, 12, 168));
  return (
    <CutStage enter="right" shakeAt={25} accent={C.red}>
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="680" height="310" viewBox="0 0 680 310" style={{ display: "block", margin: "0 auto" }}>
          <rect x="18" y="18" width="644" height="274" rx="26" fill={C.surface} stroke="rgba(239,107,107,0.55)" strokeWidth="2.5" />
          <line x1="38" y1={155 - jaw} x2="642" y2={155 - jaw} stroke={C.green} strokeWidth="4" />
          <line x1="38" y1={155 + jaw} x2="642" y2={155 + jaw} stroke={C.red} strokeWidth="4" />
          <rect x="38" y={155 - jaw} width="604" height={jaw * 2} fill="rgba(239,107,107,0.2)" />
          <text x="340" y="172" textAnchor="middle" fill={C.text} fontFamily={HF} fontSize="48" fontWeight="800">SPREAD {pts} PTS</text>
        </svg>
      </div>
    </CutStage>
  );
};

export const V_SlippageMeter: React.FC = () => {
  const f = useCurrentFrame();
  const ms = Math.round(ei(f, 0, 65, 90, 980));
  return (
    <CutStage enter="left" shakeAt={12} accent={C.amber}>
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="660" height="260" viewBox="0 0 660 260" style={{ display: "block", margin: "0 auto" }}>
          <rect x="18" y="18" width="624" height="224" rx="26" fill={C.surface} stroke={C.amber} strokeWidth="3" />
          <text x="330" y="102" textAnchor="middle" fill={C.amber} fontFamily={HF} fontSize="34" fontWeight="800">SLIPPAGE GILA-GILAAN</text>
          <text x="330" y="190" textAnchor="middle" fill={C.text} fontFamily={HF} fontSize="78" fontWeight="800">+{ms} ms</text>
        </svg>
      </div>
    </CutStage>
  );
};

export const V_CandleWhip: React.FC = () => {
  const f = useCurrentFrame();
  const candles = [
    [65, 160, 110, C.green],
    [138, 120, 245, C.red],
    [211, 235, 42, C.green],
    [284, 52, 290, C.red],
    [357, 272, 68, C.green],
    [430, 78, 262, C.red],
    [503, 248, 112, C.green],
    [576, 118, 235, C.red],
  ] as const;

  return (
    <CutStage enter="punch" shakeAt={16} accent={C.red}>
      <div style={{ width: "100%" }}>
        <svg width="680" height="340" viewBox="0 0 680 340" style={{ display: "block", margin: "0 auto" }}>
          <rect x="16" y="16" width="648" height="308" rx="26" fill={C.surface} stroke="rgba(239,107,107,0.55)" strokeWidth="2.5" />
          {candles.map(([x, y1, y2, col], i) => {
            const show = ei(f, i * 7, i * 7 + 14, 0, 1);
            return (
              <g key={i} opacity={show}>
                <line x1={x} y1={Math.min(y1, y2) - 22} x2={x} y2={Math.max(y1, y2) + 22} stroke={col} strokeWidth="4" />
                <rect x={x - 17} y={Math.min(y1, y2)} width="34" height={Math.max(18, Math.abs(y2 - y1))} rx="4" fill={col} />
              </g>
            );
          })}
          <line x1="30" y1="210" x2="650" y2="120" stroke={C.goldBright} strokeWidth="4" strokeDasharray="10 8" />
          <text x="634" y="108" textAnchor="end" fill={C.goldBright} fontFamily={BF} fontSize="20" fontWeight="800">CANDLE WHIPSAW</text>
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
    <CutStage enter="left" accent={C.amber}>
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="580" height="230" viewBox="0 0 580 230" style={{ display: "block", margin: "0 auto" }}>
          <line x1="70" y1="190" x2="510" y2="190" stroke="rgba(255,255,255,0.22)" strokeWidth="6" strokeLinecap="round" />
          <polygon points="290,112 260,190 320,190" fill={C.gold} />
          <g transform={`rotate(${angle} 290 112)`}>
            <line x1="65" y1="112" x2="515" y2="112" stroke={C.goldBright} strokeWidth="8" strokeLinecap="round" />
            <circle cx="515" cy="142" r="28" fill={C.red} />
          </g>
        </svg>
        <div style={{ ...ts(HF, 74, 800, C.text) }}>{lot} LOT</div>
      </div>
    </CutStage>
  );
};

export const V_Bahaya: React.FC = () => (
  <CutStage enter="punch" shakeAt={0} accent={C.red}>
    <div style={{ width: "100%", textAlign: "center" }}>
      <svg width="540" height="220" viewBox="0 0 540 220" style={{ display: "block", margin: "0 auto" }}>
        <polygon points="270,16 500,198 40,198" fill="rgba(239,107,107,0.2)" stroke={C.red} strokeWidth="6" />
        <text x="270" y="168" textAnchor="middle" fill={C.text} fontFamily={HF} fontSize="54" fontWeight="800">BAHAYA</text>
      </svg>
      <div style={{ ...ts(BF, 24, 800, C.red, { marginTop: 10, letterSpacing: 2 }) }}>MARGIN CALL / STOP OUT</div>
    </div>
  </CutStage>
);

export const V_BlueRed: React.FC = () => {
  const f = useCurrentFrame();
  const flow = (f * 14) % 60;
  return (
    <CutStage enter="up" accent={C.amber}>
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="680" height="310" viewBox="0 0 680 310" style={{ display: "block", margin: "0 auto" }}>
          <rect x="38" y="28" width="240" height="105" rx="22" fill="rgba(96,165,250,0.18)" stroke={C.blue} strokeWidth="3" />
          <text x="158" y="92" textAnchor="middle" fill={C.blue} fontFamily={HF} fontSize="38" fontWeight="800">BIRU</text>
          <rect x="402" y="28" width="240" height="105" rx="22" fill="rgba(239,107,107,0.18)" stroke={C.red} strokeWidth="3" />
          <text x="522" y="92" textAnchor="middle" fill={C.red} fontFamily={HF} fontSize="38" fontWeight="800">MERAH</text>
          <path d="M158 133 L158 212 L340 212 L340 258" fill="none" stroke={C.gold} strokeWidth="10" strokeDasharray="16 14" strokeDashoffset={-flow} />
          <path d="M522 133 L522 212 L340 212" fill="none" stroke={C.gold} strokeWidth="10" strokeDasharray="16 14" strokeDashoffset={-flow} />
          <rect x="195" y="250" width="290" height="52" rx="16" fill={C.gold} />
          <text x="340" y="285" textAnchor="middle" fill="#07080C" fontFamily={HF} fontSize="24" fontWeight="800">REBATE IB MASUK</text>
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
    <CutStage enter="right" accent={C.gold}>
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="580" height="235" viewBox="0 0 580 235" style={{ display: "block", margin: "0 auto 10px" }}>
          <rect x="155" y="22" width="270" height="190" rx="26" fill={C.surface} stroke={C.gold} strokeWidth="4" />
          <rect x="165" y={202 - fill * 1.65} width="250" height={fill * 1.65} rx="18" fill="rgba(212,175,55,0.28)" />
          <text x="290" y="130" textAnchor="middle" fill={C.goldBright} fontFamily={HF} fontSize="54" fontWeight="800">+${rebate}</text>
        </svg>
        <div style={ts(BF, 22, 800, C.green)}>TANGKI KOMISI TERISI TERUS</div>
      </div>
    </CutStage>
  );
};

export const V_Overtrade: React.FC = () => {
  const f = useCurrentFrame();
  const rot = f * 9;
  const count = Math.round(ei(f, 0, 56, 3, 29));
  return (
    <CutStage enter="left" accent={C.red}>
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
    <CutStage enter="up" accent={C.gold}>
      <div style={{ width: "100%", textAlign: "center" }}>
        <svg width="580" height="245" viewBox="0 0 580 245" style={{ display: "block", margin: "0 auto" }}>
          {[0, 1, 2, 3, 4].map((i) => {
            const bh = Math.min(215, 35 + i * 38 * (h / 210));
            return <rect key={i} x={75 + i * 94} y={230 - bh} width="66" height={bh} rx="12" fill={i === 4 ? C.goldBright : C.gold} opacity={0.45 + i * 0.14} />;
          })}
        </svg>
        <div style={{ ...ts(HF, 38, 800, C.goldBright, { marginTop: 8 }), ...GOLD_TEXT }}>KOMISI MAKIN TEBAL</div>
      </div>
    </CutStage>
  );
};

export const V_WarningExtrem: React.FC = () => (
  <CutStage enter="punch" shakeAt={8} accent={C.red}>
    <div style={{ width: "100%", textAlign: "center" }}>
      <svg width="640" height="210" viewBox="0 0 640 210" style={{ display: "block", margin: "0 auto" }}>
        <rect x="18" y="18" width="604" height="174" rx="26" fill="rgba(239,107,107,0.15)" stroke={C.red} strokeWidth="4" />
        <path d="M48 105 L145 105 L182 42 L224 168 L266 52 L308 154 L350 105 L592 105" fill="none" stroke={C.amber} strokeWidth="6" strokeLinecap="round" />
      </svg>
      <div style={{ ...ts(HF, 38, 800, C.text, { marginTop: 14 }) }}>VOLATILITAS EKSTREM</div>
    </div>
  </CutStage>
);

export const V_NotRamean: React.FC = () => (
  <CutStage enter="left" accent={C.red}>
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
  <CutStage enter="right" accent={C.green}>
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
  <CutStage enter="punch" accent={C.gold}>
    <div style={{ width: "100%", textAlign: "center", padding: 34, borderRadius: 30, backgroundColor: C.surface, border: `2.5px solid ${C.gold}` }}>
      <div style={{ ...ts(HF, 56, 800, C.goldBright), ...GOLD_TEXT }}>AETHER ENGINE</div>
      <div style={ts(BF, 24, 700, C.text, { marginTop: 12 })}>Bukan jual mimpi profit instan</div>
    </div>
  </CutStage>
);

export const V_FocusOne: React.FC = () => (
  <CutStage enter="left" accent={C.gold}>
    <div style={{ width: "100%", padding: 34, borderRadius: 28, backgroundColor: C.surface, border: `2.5px solid ${C.gold}`, ...fx("row", 22) }}>
      <div style={{ ...ts(HF, 54, 800, "#07080C"), padding: "12px 22px", borderRadius: 18, backgroundColor: C.gold }}>01</div>
      <div style={ts(HF, 44, 800, C.text)}>ATURAN JELAS</div>
    </div>
  </CutStage>
);

export const V_HardSL: React.FC = () => (
  <CutStage enter="right" accent={C.green}>
    <div style={{ width: "100%", ...fx("column", 16, { alignItems: "stretch" }) }}>
      <div style={{ padding: "24px 28px", borderRadius: 24, backgroundColor: C.surface, border: `2.5px solid ${C.green}`, ...ts(HF, 36, 800, C.green) }}>🔒 HARD STOP LOSS</div>
      <div style={{ padding: "24px 28px", borderRadius: 24, backgroundColor: C.surface, border: `2.5px solid ${C.gold}`, ...ts(HF, 36, 800, C.goldBright) }}>🎯 DISIPLIN TANPA EMOSI</div>
    </div>
  </CutStage>
);

export const V_Disclaimer: React.FC = () => (
  <CutStage enter="punch" shakeAt={0} accent={C.red}>
    <div style={{ width: "100%", padding: 36, borderRadius: 28, backgroundColor: "rgba(239,107,107,0.16)", border: `3px solid ${C.red}`, textAlign: "center" }}>
      <div style={ts(HF, 42, 800, C.red)}>⚠ TRADING BERISIKO TINGGI</div>
    </div>
  </CutStage>
);

export const V_Realist: React.FC = () => (
  <CutStage enter="left" accent={C.gold}>
    <div style={{ width: "100%", padding: 34, borderRadius: 28, backgroundColor: C.surface, border: `2.5px solid ${C.gold}`, textAlign: "center" }}>
      <div style={ts(BF, 20, 800, C.muted, { letterSpacing: 2 })}>TRANSPARAN</div>
      <div style={{ ...ts(HF, 46, 800, C.goldBright, { marginTop: 8 }), ...GOLD_TEXT }}>DETAIL REALISTIS</div>
    </div>
  </CutStage>
);

export const V_CtaBio: React.FC = () => {
  const f = useCurrentFrame();
  const orbit = f * 2.5;
  const pulse = 1 + Math.sin(f / 5) * 0.035;
  return (
    <CutStage enter="punch" accent={C.goldBright}>
      <div style={{ width: "100%", textAlign: "center" }}>
        <div style={{ position: "relative", width: 280, height: 220, margin: "0 auto 14px" }}>
          <svg width="280" height="220" viewBox="0 0 280 220" style={ab({ inset: 0 })}>
            <ellipse cx="140" cy="110" rx="122" ry="92" fill="none" stroke={C.gold} strokeWidth="2.5" strokeDasharray="16 12" opacity="0.6" transform={`rotate(${orbit} 140 110)`} />
          </svg>
          <Img src={staticFile("logo.png")} style={{ width: 280, height: 220, objectFit: "contain", position: "relative", filter: "drop-shadow(0 14px 36px rgba(212,175,55,.45))" }} />
        </div>
        <div style={{ padding: "18px 40px", borderRadius: 999, background: `linear-gradient(135deg,${C.goldBright},${C.gold} 55%,${C.goldDark})`, ...ts(HF, 29, 800, "#07080C"), display: "inline-block", transform: `scale(${pulse})` }}>
          CEK LINK DI BIO →
        </div>
      </div>
    </CutStage>
  );
};
