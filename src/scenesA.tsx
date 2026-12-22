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

const CutStage: React.FC<{
  children: React.ReactNode;
  enter?: "left" | "right" | "up" | "punch";
  shakeAt?: number;
}> = ({ children, enter = "punch", shakeAt }) => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: D } = useVideoConfig();
  const p = sp(f, fps, 0, 14, 440);
  const out = ei(f, Math.max(1, D - 3), D, 1, 0);
  const flash = ei(f, 0, 4, 0.22, 0);

  const skew =
    enter === "left" ? (1 - p) * -7 :
    enter === "right" ? (1 - p) * 7 :
    enter === "up" ? (1 - p) * -4 : 0;
  const tx = enter === "left" ? (1 - p) * 90 : enter === "right" ? (1 - p) * -90 : 0;
  const ty = enter === "up" ? (1 - p) * 60 : 0;
  const sc = enter === "punch" ? 1.14 - 0.14 * p : 0.94 + 0.06 * p;
  const sh =
    shakeAt !== undefined && f >= shakeAt && f <= shakeAt + 10
      ? Math.sin(f * 4.1) * (11 - (f - shakeAt))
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
        <AbsoluteFill style={fx("column", 0, { padding: "210px 150px 475px 84px", justifyContent: "center" })}>
          {children}
        </AbsoluteFill>
      </div>
      {flash > 0.01 && (
        <div
          style={ab({
            inset: 0,
            background: "radial-gradient(circle, rgba(243,218,130,0.20), transparent 68%)",
            opacity: flash,
            pointerEvents: "none",
          })}
        />
      )}
    </AbsoluteFill>
  );
};

export const KineticBg: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const danger = (f >= 330 && f < 706) || (f >= 968 && f < 1237);
  const accent = danger ? C.red : C.gold;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      <div
        style={ab({
          inset: -120,
          backgroundImage:
            "linear-gradient(rgba(212,175,55,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.05) 1px,transparent 1px)",
          backgroundSize: "96px 96px",
          transform: `translate3d(${-(f * 2.4) % 96}px, ${Math.sin(f / 22) * 24}px, 0)`,
        })}
      />
      <div
        style={ab({
          inset: 0,
          background: danger
            ? "radial-gradient(circle at 48% 45%, rgba(239,107,107,0.16), rgba(7,8,12,0.88) 72%)"
            : "radial-gradient(circle at 48% 45%, rgba(212,175,55,0.15), rgba(7,8,12,0.88) 72%)",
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

  return (
    <div style={ab({ top: 112, left: 84, right: 150 })}>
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
          <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: col }} />
          <span style={ts(HF, 20, 800, C.text)}>XAUUSD</span>
        </div>
        <span style={ts(BF, 17, 800, col, { letterSpacing: 1.4 })}>{label}</span>
        <span style={ts(BF, 17, 600, C.muted)}>{fmt(sec)}/{fmt(tot)}</span>
      </div>
    </div>
  );
};

export const SyncCaption: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hit = SRT_CUES.find(([a, b]) => f >= a && f <= b + 5);
  if (!hit) return null;
  const [a, b, text] = hit;
  const words = text.split(/\s+/).filter(Boolean);
  const step = Math.max(1, (b - a) / words.length);
  const active = Math.min(words.length - 1, Math.max(0, Math.floor((f - a) / step)));
  const p = sp(f, fps, a, 16, 420);

  return (
    <div style={ab({ bottom: 365, left: 84, right: 150, display: "flex", justifyContent: "center", opacity: Math.min(1, p * 1.4), transform: `translate3d(0,${(1 - p) * 14}px,0)` })}>
      <div style={{ padding: "14px 24px", borderRadius: 18, backgroundColor: "rgba(7,8,12,0.95)", border: "1.5px solid rgba(212,175,55,0.45)", ...fx("row", 8, { flexWrap: "wrap", justifyContent: "center", maxWidth: 840 }) }}>
        {words.map((w, i) => {
          const isCur = i === active;
          return (
            <span
              key={`${a}-${i}`}
              style={ts(HF, 29, 800, isCur ? "#07080C" : C.text, {
                padding: isCur ? "2px 9px" : "2px 2px",
                borderRadius: 8,
                backgroundColor: isCur ? C.goldBright : "transparent",
              })}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

const KeyCard: React.FC<{
  tag: string;
  title: string;
  sub?: string;
  color?: string;
  enter?: "left" | "right" | "up" | "punch";
  shakeAt?: number;
  children?: React.ReactNode;
}> = ({ tag, title, sub, color = C.goldBright, enter = "punch", shakeAt, children }) => (
  <CutStage enter={enter} shakeAt={shakeAt}>
    <div style={{ width: "100%", textAlign: "center", padding: "36px 30px", borderRadius: 30, backgroundColor: C.surface, border: `2.5px solid ${color}` }}>
      <div style={ts(BF, 18, 800, color, { letterSpacing: 2.2, marginBottom: 10 })}>{tag}</div>
      {children}
      <div style={ts(HF, 52, 800, color, { lineHeight: 1.06 })}>{title}</div>
      {sub && <div style={ts(BF, 23, 700, C.text, { marginTop: 12 })}>{sub}</div>}
    </div>
  </CutStage>
);

// 32 Scene visual nyambung ke kata kunci VO
export const S01_Jujur: React.FC = () => <KeyCard tag="HOOK" title="JUJUR AJA" sub="Realita di balik teriakan news" enter="punch" />;
export const S02_BanyakIB: React.FC = () => <KeyCard tag="NARATOR" title="BANYAK IB" sub="Hobi teriak di grup & live" color={C.amber} enter="left" />;
export const S03_GasNews: React.FC = () => <KeyCard tag="SERUAN" title="GAS NEWS!" sub="Ajakan entry saat rilis data" color={C.red} enter="punch" shakeAt={2} />;
export const S04_NFP: React.FC = () => <KeyCard tag="DATA #1" title="NFP" sub="Non-Farm Payrolls" enter="up" />;
export const S05_CPI: React.FC = () => <KeyCard tag="DATA #2" title="CPI" sub="Consumer Price Index" enter="left" />;
export const S06_PPI: React.FC = () => <KeyCard tag="DATA #3" title="PPI" sub="Producer Price Index" enter="right" />;
export const S07_FOMC: React.FC = () => <KeyCard tag="DATA #4" title="FOMC" sub="Suku bunga & statement The Fed" color={C.amber} enter="punch" />;
export const S08_Gampang: React.FC = () => <KeyCard tag="STAMPA" title='"GAMPANG!"?' sub="Kalimat paling menjebak" color={C.red} enter="punch" shakeAt={0} />;
export const S09_Spread: React.FC = () => {
  const f = useCurrentFrame();
  const pts = Math.round(ei(f, 0, 75, 14, 172));
  return <KeyCard tag="NEWS RILIS" title={`SPREAD ${pts} PTS`} sub="Bid-ask melebar mendadak" color={C.red} enter="right" shakeAt={10} />;
};
export const S10_Slippage: React.FC = () => {
  const f = useCurrentFrame();
  const ms = Math.round(ei(f, 0, 60, 80, 960));
  return <KeyCard tag="EKSEKUSI" title={`+${ms} ms`} sub="Slippage gila-gilaan" color={C.amber} enter="left" shakeAt={8} />;
};
export const S11_CandleWhip: React.FC = () => (
  <KeyCard tag="GRAFIK" title="CANDLE WHIP" sub="Naik turun dalam hitungan detik" color={C.red} enter="punch" shakeAt={6}>
    <svg width="460" height="110" viewBox="0 0 460 110" style={{ display: "block", margin: "0 auto 12px" }}>
      <path d="M20 75 L90 25 L160 95 L230 15 L300 100 L370 30 L440 70" fill="none" stroke={C.goldBright} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </KeyCard>
);
export const S12_BuySell: React.FC = () => <KeyCard tag="ASAL KLIK" title="BUY / SELL" sub="Masuk tanpa konfirmasi" color={C.amber} enter="up" />;
export const S13_LotGede: React.FC = () => {
  const f = useCurrentFrame();
  const lot = ei(f, 0, 55, 0.5, 10.0).toFixed(1);
  return <KeyCard tag="OVER-SIZE" title={`${lot} LOT`} sub="Beban margin membengkak" color={C.red} enter="left" />;
};
export const S14_Bahaya: React.FC = () => <KeyCard tag="PERINGATAN" title="BAHAYA!" sub="Margin call & stop out mengintai" color={C.red} enter="punch" shakeAt={0} />;
export const S15_AkunBiru: React.FC = () => <KeyCard tag="SKENARIO A" title="AKUN BIRU" sub="Floating profit / win" color={C.blue} enter="left" />;
export const S16_AkunMerah: React.FC = () => <KeyCard tag="SKENARIO B" title="AKUN MERAH" sub="Floating loss / cut loss" color={C.red} enter="right" />;
export const S17_RebateJalan: React.FC = () => {
  const f = useCurrentFrame();
  const v = Math.round(ei(f, 0, 80, 120, 3450));
  return <KeyCard tag="MODEL IB" title={`+$${v}`} sub="Rebate per lot tetap jalan" enter="up" />;
};
export const S18_KantongIB: React.FC = () => <KeyCard tag="KOMISI" title="MASUK IB" sub="Tetap cair apapun hasilmu" color={C.amber} enter="punch" />;
export const S19_Overtrade: React.FC = () => {
  const f = useCurrentFrame();
  const x = Math.round(ei(f, 0, 50, 3, 28));
  return <KeyCard tag="SIKLUS" title={`${x}x ENTRY`} sub="Overtrade pas news" color={C.red} enter="left" />;
};
export const S20_KomisiTebal: React.FC = () => <KeyCard tag="AKUMULASI" title="MAKIN TEBAL" sub="Semakin sering, semakin besar" enter="up" />;
export const S21_HatiHati: React.FC = () => <KeyCard tag="FILTER" title="HATI-HATI" sub="Jangan telan mentah ajakan entry" color={C.amber} enter="punch" shakeAt={4} />;
export const S22_Volatilitas: React.FC = () => <KeyCard tag="KONDISI" title="EKSTREM" sub="Volatilitas di luar batas wajar" color={C.red} enter="right" />;
export const S23_BukanRamean: React.FC = () => <KeyCard tag="MINDSET" title="BUKAN RAMEAN" sub="Trading bukan FOMO massal" color={C.red} enter="left" />;
export const S24_Aturan: React.FC = () => <KeyCard tag="FONDASI" title="JAGA ATURAN" sub="SOP jalan sebelum entry" color={C.green} enter="up" />;
export const S25_Risiko: React.FC = () => <KeyCard tag="KONTROL" title="TERKONTROL" sub="Risiko diukur di depan" color={C.green} enter="right" />;
export const S26_Aether: React.FC = () => <KeyCard tag="SISTEM" title="AETHER ENGINE" sub="Bukan jual mimpi profit instan" enter="punch" />;
export const S27_FokusSatu: React.FC = () => <KeyCard tag="PRINSIP" title="ATURAN JELAS" sub="Fokus satu: struktur & batas" color={C.green} enter="left" />;
export const S28_HardSL: React.FC = () => <KeyCard tag="PROTEKSI" title="HARD STOP LOSS" sub="Wajib terpasang tiap posisi" color={C.green} enter="punch" shakeAt={3} />;
export const S29_Disiplin: React.FC = () => <KeyCard tag="EKSEKUSI" title="TANPA EMOSI" sub="Disiplin ikuti rencana" enter="right" />;
export const S30_Berisiko: React.FC = () => <KeyCard tag="DISCLAIMER" title="RISIKO TINGGI" sub="Trading tetap berisiko tinggi" color={C.red} enter="punch" shakeAt={0} />;
export const S31_Realistis: React.FC = () => <KeyCard tag="TRANSPARAN" title="REALISTIS" sub="Lihat detailnya apa adanya" color={C.amber} enter="up" />;
export const S32_CtaBio: React.FC = () => (
  <CutStage enter="punch">
    <div style={{ width: "100%", textAlign: "center" }}>
      <Img
        src={staticFile("logo.png")}
        style={{ width: 240, height: 185, objectFit: "contain", margin: "0 auto 14px", filter: "drop-shadow(0 14px 36px rgba(212,175,55,.45))" }}
      />
      <div style={ts(HF, 32, 800, "#07080C", { padding: "18px 40px", borderRadius: 999, background: `linear-gradient(135deg,${C.goldBright},${C.gold} 55%,${C.goldDark})`, display: "inline-block" })}>
        CEK LINK DI BIO
      </div>
    </div>
  </CutStage>
);
