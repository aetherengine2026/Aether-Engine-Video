import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadM } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadI } from "@remotion/google-fonts/Inter";

export const { fontFamily: HF } = loadM("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: BF } = loadI("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });

export const C = {
  bg: "#0B0C10",
  cd: "rgba(20,22,29,0.92)",
  cd2: "rgba(14,16,22,0.88)",
  bd: "rgba(212,175,55,0.32)",
  bs: "rgba(255,255,255,0.09)",
  g: "#D4AF37",
  gb: "#F3DA82",
  gd: "#9D7B1D",
  tx: "#F5F5F7",
  mu: "#A1A7B5",
  r: "#EF6B6B",
  rs: "rgba(239,107,107,0.16)",
  rb: "rgba(239,107,107,0.5)",
  a: "#F0A84B",
  gn: "#34D399",
  gns: "rgba(52,211,153,0.14)",
  gnb: "rgba(52,211,153,0.45)",
};

export const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const GT: React.CSSProperties = {
  backgroundImage: `linear-gradient(135deg,${C.gb},${C.g} 52%,${C.gd})`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: C.g,
};

// Spring lebih cepat & responsif (0.25-0.4s)
export const sp = (f: number, fps: number, d = 0, dg = 18, sf = 280) =>
  spring({ frame: Math.max(0, f - d), fps, config: { damping: dg, stiffness: sf } });

export const ei = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { ...CL, easing: Easing.out(Easing.cubic) });

export const shake = (f: number, a: number, b: number, amp = 8) =>
  f >= a && f <= b ? Math.sin(f * 2.9) * amp * interpolate(f, [a, b], [1, 0], CL) : 0;

export const fx = (dir: "row" | "column", gap = 0, extra?: React.CSSProperties): React.CSSProperties =>
  ({ display: "flex", flexDirection: dir, alignItems: "center", gap, ...extra });

export const ts = (ff: string, s: number, w: number, c: string, x?: React.CSSProperties): React.CSSProperties =>
  ({ fontFamily: ff, fontSize: s, fontWeight: w, color: c, ...x });

export const ab = (x: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...x });

type Candle = readonly [number, number, number, number]; // [open, high, low, close]

// Data candlestick deterministik untuk background
const BG_CANDLES: readonly Candle[] = (() => {
  const arr: Candle[] = [];
  let p = 520;
  for (let i = 0; i < 42; i++) {
    const wave = Math.sin(i * 0.72) * 58 + Math.cos(i * 1.45) * 34;
    const o = p;
    const c = Math.max(180, Math.min(840, o + wave));
    const top = Math.min(o, c) - 18 - ((i * 17) % 44);
    const bot = Math.max(o, c) + 18 + ((i * 23) % 44);
    arr.push([o, top, bot, c]);
    p = c;
  }
  return arr;
})();

const hash = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

// Background hidup: grid bergerak + candlestick samar + volume bars + glow adaptif
export const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const pan = (f * 1.15) % 46;
  const dx = Math.sin(f / 55) * 45;
  const dy = Math.cos(f / 68) * 38;
  const isDanger = (f >= 478 && f < 628) || (f >= 670 && f < 898);
  const orbColor = isDanger ? "rgba(239,107,107,.16)" : "rgba(212,175,55,.18)";
  const liveY = 480 + Math.sin(f / 26) * 110 + Math.cos(f / 11) * 28;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      {/* Grid harga bergerak */}
      <div
        style={ab({
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(212,175,55,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.055) 1px,transparent 1px)",
          backgroundSize: "72px 72px",
          backgroundPosition: `${-pan}px 0px`,
        })}
      />

      {/* Glow adaptif */}
      <div
        style={ab({
          width: 820,
          height: 820,
          borderRadius: "50%",
          top: 220 + dy,
          left: 110 + dx,
          background: `radial-gradient(circle,${orbColor},rgba(212,175,55,.02) 52%,transparent 75%)`,
        })}
      />
      <div
        style={ab({
          width: 720,
          height: 720,
          borderRadius: "50%",
          bottom: 140 - dy,
          right: -100 - dx * 0.5,
          background: "radial-gradient(circle,rgba(212,175,55,.11),transparent 70%)",
        })}
      />

      {/* Full-screen translucent Candlestick Chart */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={ab({ inset: 0, opacity: isDanger ? 0.25 : 0.21 })}
      >
        {[340, 620, 900, 1180, 1460].map((y) => (
          <line
            key={y}
            x1={0}
            y1={y}
            x2={1080}
            y2={y}
            stroke="rgba(255,255,255,.09)"
            strokeWidth={1.5}
            strokeDasharray="6 10"
          />
        ))}
        {/* Level harga aktif bergerak */}
        <line
          x1={0}
          y1={liveY + 260}
          x2={1080}
          y2={liveY + 260}
          stroke={isDanger ? C.r : C.g}
          strokeWidth={2}
          strokeDasharray="10 10"
          opacity={0.7}
        />
        <g transform={`translate(${-pan * 1.4}, 180)`}>
          {BG_CANDLES.map(([o, h, l, c], i) => {
            const x = i * 32;
            const bull = c < o;
            const col = bull ? (isDanger ? C.a : C.g) : C.r;
            const top = Math.min(o, c) + 210 + Math.sin(f / 42 + i * 0.5) * 18;
            const bot = Math.max(o, c) + 210 + Math.sin(f / 42 + i * 0.5) * 18;
            const hi = h + 210 + Math.sin(f / 42 + i * 0.5) * 18;
            const lo = l + 210 + Math.sin(f / 42 + i * 0.5) * 18;
            return (
              <g key={i}>
                <line x1={x} y1={hi} x2={x} y2={lo} stroke={col} strokeWidth={2.5} opacity={0.85} />
                <rect
                  x={x - 9}
                  y={top}
                  width={18}
                  height={Math.max(8, bot - top)}
                  rx={2}
                  fill={col}
                  opacity={bull ? 0.55 : 0.45}
                />
              </g>
            );
          })}
        </g>
        {/* Subtle bottom volume bars */}
        {Array.from({ length: 34 }).map((_, i) => {
          const vh = 40 + hash(i + Math.floor(f / 12)) * 130;
          return (
            <rect
              key={i}
              x={i * 33}
              y={1920 - vh}
              width={20}
              height={vh}
              rx={3}
              fill={i % 3 === 0 ? C.r : C.g}
              opacity={0.14}
            />
          );
        })}
      </svg>

      {/* Vignette agar card di tengah tetap tajam */}
      <div
        style={ab({
          inset: 0,
          background:
            "radial-gradient(ellipse at 47% 48%,rgba(11,12,16,.28) 28%,rgba(6,7,10,.82) 100%)",
        })}
      />

      {/* Progress bar paling atas */}
      <div style={ab({ top: 0, left: 0, right: 0, height: 7, backgroundColor: "rgba(255,255,255,.08)" })}>
        <div
          style={{
            height: "100%",
            width: `${interpolate(f, [0, D], [0, 100], CL)}%`,
            background: `linear-gradient(90deg,${C.gd},${C.g},${C.gb})`,
            boxShadow: "0 0 18px rgba(212,175,55,.65)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// Box TIDAK diubah: padding & alignment TikTok persis seperti semula
export const Box: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => (
  <AbsoluteFill
    style={fx("column", 0, { padding: "190px 150px 310px 84px", justifyContent: "center", opacity: o })}
  >
    {children}
  </AbsoluteFill>
);

export const Tag: React.FC<{ t: string; c?: string; mb?: number }> = ({ t, c = C.g, mb = 28 }) => (
  <div
    style={{
      ...ts(BF, 22, 700, c, { letterSpacing: 3.2, textTransform: "uppercase" }),
      border: `1.5px solid ${c}66`,
      backgroundColor: `${c}18`,
      padding: "10px 24px",
      borderRadius: 999,
      marginBottom: mb,
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
    }}
  >
    <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: c, boxShadow: `0 0 12px ${c}` }} />
    {t}
  </div>
);

// Header atas tipis (mengisi ruang kosong atas tanpa menggeser Box)
export const TopHud: React.FC = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: D } = useVideoConfig();
  const sec = Math.min(63, Math.floor(f / fps));
  const tot = Math.floor(D / fps);
  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const [idx, label, col] =
    f < 263
      ? [0, "REALITA", C.g]
      : f < 628
      ? [1, f >= 478 ? "SL DRAG" : "SETUP RAPI", f >= 478 ? C.r : C.g]
      : f < 898
      ? [2, "EMOSI", C.r]
      : f < 1318
      ? [3, f < 1075 ? "DISIPLIN" : "ATURAN", f < 1075 ? C.a : C.g]
      : f < 1661
      ? [4, "AETHER ENGINE", C.g]
      : [5, "RISIKO", C.a];

  const blink = 0.65 + Math.sin(f / 5) * 0.35;

  return (
    <div
      style={ab({
        top: 66,
        left: 84,
        right: 150,
        height: 68,
        borderRadius: 20,
        backgroundColor: "rgba(16,18,24,0.82)",
        border: `1.5px solid ${col}44`,
        padding: "0 22px",
        ...fx("row", 0, { justifyContent: "space-between" }),
        boxShadow: "0 10px 30px rgba(0,0,0,.35)",
      })}
    >
      <div style={fx("row", 10)}>
        <div style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: col, opacity: blink, boxShadow: `0 0 12px ${col}` }} />
        <span style={ts(HF, 20, 800, C.tx, { letterSpacing: 1.5 })}>XAUUSD</span>
        <span style={ts(BF, 17, 600, C.mu)}>• M15</span>
      </div>

      {/* 6 segmen bab */}
      <div style={fx("row", 6)}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            style={{
              width: i === idx ? 32 : 16,
              height: 6,
              borderRadius: 99,
              backgroundColor: i < idx ? C.gd : i === idx ? col : "rgba(255,255,255,.15)",
            }}
          />
        ))}
      </div>

      <div style={fx("row", 10)}>
        <span
          style={{
            ...ts(BF, 16, 800, col, { letterSpacing: 1 }),
            backgroundColor: `${col}1C`,
            padding: "4px 10px",
            borderRadius: 8,
          }}
        >
          {label}
        </span>
        <span style={ts(BF, 18, 600, C.mu)}>{fmt(sec)}/{fmt(tot)}</span>
      </div>
    </div>
  );
};

// Subtitle kinetik tersinkron VO (menggunakan batas kiri/kanan yg sama dgn Box)
const SUBS: readonly (readonly [number, number, readonly string[]])[] = [
  [0, 30, ["Jujur", "aja,"]],
  [30, 72, ["kebanyakan", "trader", "gold"]],
  [72, 100, ["itu", "kalah", "bukan"]],
  [100, 154, ["karena", "nggak", "bisa", "analisa,"]],
  [154, 192, ["tapi", "karena"]],
  [192, 248, ["tangan", "sendiri."]],
  [262, 300, ["Coba", "ingat-ingat,"]],
  [300, 336, ["analisa", "udah", "rapi,"]],
  [336, 378, ["stop", "loss", "udah", "dipasang."]],
  [378, 438, ["Tapi", "pas", "harga", "makin", "dekat"]],
  [438, 466, ["ke", "garis", "rugi,"]],
  [466, 502, ["jari", "mulai", "gatal."]],
  [502, 552, ["Stop", "loss", "digeser", "makin", "jauh"]],
  [552, 578, ["sambil", "berharap,"]],
  [578, 622, ["bentar", "lagi", "juga", "balik."]],
  [628, 672, ["Atau", "baru", "kena", "rugi", "sekali,"]],
  [672, 706, ["emosi", "langsung", "naik."]],
  [706, 746, ["Buka", "posisi", "baru"]],
  [746, 776, ["tanpa", "rencana."]],
  [776, 824, ["Cuma", "pengen", "buru-buru"]],
  [824, 886, ["balikin", "modal", "hari", "ini", "juga."]],
  [898, 958, ["Di", "market", "gold", "geraknya", "cepat,"]],
  [958, 1016, ["musuh", "terberat", "bukan", "grafik,"]],
  [1016, 1068, ["tapi", "disiplin", "sendiri."]],
  [1072, 1122, ["Makanya,", "peran", "robot", "trading"]],
  [1122, 1178, ["bukan", "bikin", "kaya", "instan,"]],
  [1178, 1234, ["tapi", "jaga", "aturan", "tetap", "jalan"]],
  [1234, 1284, ["tanpa", "emosi."]],
  [1316, 1372, ["Aether", "Engine", "dibuat", "untuk", "itu."]],
  [1372, 1426, ["Setiap", "posisi", "wajib", "punya"]],
  [1426, 1476, ["stop", "loss", "&", "take", "profit", "keras"]],
  [1476, 1516, ["dan", "pengaturannya", "simpel."]],
  [1516, 1556, ["Cukup", "atur", "risiko."]],
  [1556, 1650, ["Nggak", "ada", "drama", "iseng", "geser", "garis."]],
  [1660, 1718, ["Ingat,", "trading", "tetap", "berisiko", "tinggi,"]],
  [1718, 1782, ["kalau", "penasaran", "detailnya", "realistis,"]],
  [1782, 1872, ["cek", "Aether", "Engine", "di", "link", "bio."]],
];

const BAD_WORDS = new Set([
  "kalah", "rugi,", "rugi", "gatal.", "digeser", "emosi", "emosi.", "tanpa",
  "balikin", "musuh", "drama", "iseng", "berisiko", "tinggi,", "bukan",
]);
const GOLD_WORDS = new Set([
  "analisa,", "tangan", "sendiri.", "rapi,", "stop", "loss", "take", "profit",
  "disiplin", "aturan", "aether", "engine", "simpel.", "risiko.", "link", "bio.",
]);

export const Subs: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const item = SUBS.find(([a, b]) => f >= a && f < b);
  if (!item) return null;

  const [a, b, words] = item;
  const pop = sp(f, fps, a, 16, 360);
  const progress = Math.min(0.999, Math.max(0, (f - a) / Math.max(1, b - a - 2)));
  const activeIdx = Math.floor(progress * words.length);
  const fadeOut = interpolate(f, [b - 5, b], [1, 0], CL);

  return (
    <div
      style={ab({
        bottom: 196, // Naikkan angka ini jika caption TikTok panjang
        left: 84,
        right: 150,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      })}
    >
      <div
        style={{
          maxWidth: "100%",
          padding: "16px 28px",
          borderRadius: 22,
          backgroundColor: "rgba(11,12,16,0.88)",
          border: "1.5px solid rgba(212,175,55,0.34)",
          boxShadow: "0 14px 36px rgba(0,0,0,0.55)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "8px 12px",
          opacity: fadeOut * Math.min(1, pop * 1.4),
          transform: `translateY(${(1 - pop) * 18}px) scale(${0.92 + 0.08 * pop})`,
        }}
      >
        {words.map((w, i) => {
          const clean = w.toLowerCase();
          const isAct = i === activeIdx;
          const isPast = i < activeIdx;
          const accent = BAD_WORDS.has(clean) ? C.r : GOLD_WORDS.has(clean) ? C.gb : C.gb;
          const color = isAct ? accent : isPast ? C.tx : "rgba(245,245,247,0.48)";
          return (
            <span
              key={i}
              style={{
                ...ts(HF, 34, isAct ? 800 : 700, color, { lineHeight: 1.15 }),
                textShadow: isAct ? `0 0 18px ${BAD_WORDS.has(clean) ? "rgba(239,107,107,0.65)" : "rgba(212,175,55,0.65)"}` : "none",
                transform: isAct ? "scale(1.06)" : "scale(1)",
                display: "inline-block",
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

// === SCENE 1: HOOK PADAT + CANDLESTICK SETUP + PERBANDINGAN EKSEKUSI ===
const S1_CANDLES: readonly Candle[] = [
  [215, 196, 232, 200], [200, 182, 212, 186], [186, 174, 204, 198], [198, 180, 208, 184],
  [184, 152, 192, 156], [156, 140, 174, 168], [168, 134, 176, 138], [138, 118, 150, 122],
  [122, 108, 138, 130], [130, 96, 136, 100], [100, 82, 110, 86], [86, 68, 98, 72],
  [72, 58, 90, 82], [82, 52, 88, 56],
];

export const S1: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const en = sp(f, fps, 0, 17, 290);
  const st = ei(f, 94, 106, 0, 100);
  const sx = shake(f, 96, 114, 12);
  const sO = interpolate(f, [148, 159], [1, 0], CL);
  const sI = sp(f, fps, 158, 17, 300);
  const sl = sp(f, fps, 186, 15, 340);
  const clickPulse = Math.sin(f * 0.65) > 0.2;

  return (
    <Box o={interpolate(f, [249, 263], [1, 0], CL)}>
      {f < 159 ? (
        <div
          style={{
            width: "100%",
            textAlign: "center",
            opacity: sO * en,
            transform: `translate(${sx}px, ${(1 - en) * 28}px) scale(${0.94 + 0.06 * en})`,
          }}
        >
          <Tag t="REALITA TRADER GOLD" mb={24} />
          <div style={ts(HF, 46, 600, C.mu, { marginBottom: 14, lineHeight: 1.2 })}>
            Kebanyakan kalah bukan karena gagal
          </div>
          <div style={{ position: "relative", display: "inline-block", ...ts(HF, 94, 800, C.tx, { letterSpacing: 1.5, marginBottom: 34 }) }}>
            ANALISA.
            <div
              style={ab({
                left: -14,
                top: "52%",
                height: 12,
                width: `${st * 1.06}%`,
                borderRadius: 99,
                backgroundColor: C.g,
                transform: "rotate(-4deg)",
                boxShadow: "0 0 28px rgba(212,175,55,.78)",
              })}
            />
          </div>

          {/* Chart Setup Card besar supaya layar langsung padat */}
          <div
            style={{
              width: "100%",
              borderRadius: 32,
              backgroundColor: C.cd,
              border: `2px solid ${f >= 98 ? C.bd : C.gnb}`,
              padding: "24px 26px 20px",
              boxShadow: "0 22px 60px rgba(0,0,0,.5)",
              marginBottom: 24,
            }}
          >
            <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 14 })}>
              <div style={fx("row", 10)}>
                <span style={ts(HF, 24, 800, C.tx)}>XAUUSD • SETUP</span>
                <span style={{ ...ts(BF, 18, 700, C.gn), backgroundColor: C.gns, padding: "4px 12px", borderRadius: 99 }}>
                  RAPI ✓
                </span>
              </div>
              <span style={ts(BF, 20, 700, C.g)}>STRUKTUR VALID</span>
            </div>

            <svg width="100%" viewBox="0 0 700 280" style={{ display: "block" }}>
              {/* Zone TP & SL */}
              <rect x={12} y={32} width={676} height={138} rx={10} fill="rgba(52,211,153,.09)" />
              <rect x={12} y={170} width={676} height={74} rx={10} fill="rgba(239,107,107,.09)" />
              {[70, 170, 244].map((y) => (
                <line key={y} x1={12} y1={y} x2={688} y2={y} stroke="rgba(255,255,255,.08)" strokeWidth={1.5} />
              ))}
              <line x1={12} y1={52} x2={688} y2={52} stroke={C.gn} strokeWidth={2.5} strokeDasharray="8 6" />
              <line x1={12} y1={170} x2={688} y2={170} stroke={C.g} strokeWidth={2.5} strokeDasharray="8 6" />
              <line x1={12} y1={244} x2={688} y2={244} stroke={C.r} strokeWidth={2.5} strokeDasharray="8 6" />
              <rect x={18} y={18} width={62} height={26} rx={6} fill={C.gn} />
              <text x={49} y={36} textAnchor="middle" fill="#0B0C10" fontFamily={BF} fontSize={15} fontWeight={800}>TP</text>
              <rect x={18} y={136} width={86} height={26} rx={6} fill={C.bg} stroke={C.g} strokeWidth={1.5} />
              <text x={61} y={154} textAnchor="middle" fill={C.g} fontFamily={BF} fontSize={14} fontWeight={800}>ENTRY</text>
              <rect x={18} y={248} width={62} height={24} rx={6} fill={C.r} />
              <text x={49} y={265} textAnchor="middle" fill="#FFF" fontFamily={BF} fontSize={14} fontWeight={800}>SL</text>

              {S1_CANDLES.map(([o, h, l, c], i) => {
                const showAt = 6 + i * 4.5;
                if (f < showAt) return null;
                const p = sp(f, fps, showAt, 16, 360);
                const x = 128 + i * 40;
                const bull = c < o;
                const col = bull ? C.gn : C.r;
                return (
                  <g key={i} opacity={p} transform={`translate(0, ${(1 - p) * 20})`}>
                    <line x1={x} y1={h} x2={x} y2={l} stroke={col} strokeWidth={3} />
                    <rect
                      x={x - 10}
                      y={Math.min(o, c)}
                      width={20}
                      height={Math.max(8, Math.abs(c - o))}
                      rx={3}
                      fill={col}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 3 mini status pills */}
          <div style={fx("row", 14, { width: "100%", justifyContent: "space-between" })}>
            {[
              ["Analisa", "OKE ✓", C.gn],
              ["SL Awal", "TERPASANG", C.g],
              ["Masalahnya", f >= 96 ? "EKSEKUSI ✕" : "NANTI...", f >= 96 ? C.r : C.mu],
            ].map(([k, v, col], i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  padding: "16px 12px",
                  borderRadius: 20,
                  backgroundColor: C.cd2,
                  border: `1.5px solid ${col}55`,
                  textAlign: "center",
                }}
              >
                <div style={ts(BF, 17, 600, C.mu)}>{k}</div>
                <div style={ts(HF, 20, 800, col, { marginTop: 4 })}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ width: "100%", textAlign: "center" }}>
          <div style={ts(HF, 46, 600, C.mu, { marginBottom: 14, opacity: sI, transform: `translateY(${(1 - sI) * 24}px)` })}>
            Tapi karena...
          </div>
          <div
            style={{
              ...ts(HF, 96, 800, C.g, { lineHeight: 1.03, letterSpacing: 1 }),
              opacity: sl,
              transform: `scale(${1.18 - 0.18 * sl})`,
              ...GT,
            }}
          >
            TANGAN
            <br />
            SENDIRI.
          </div>
          <div
            style={{
              width: ei(f, 190, 212, 0, 360),
              height: 5,
              background: `linear-gradient(90deg,transparent,${C.g},transparent)`,
              margin: "24px auto 36px",
              borderRadius: 99,
            }}
          />

          {/* Perbandingan visual cepat: Rencana vs Klik Panik */}
          <div style={fx("row", 18, { width: "100%", alignItems: "stretch" })}>
            <div
              style={{
                flex: 1,
                borderRadius: 28,
                backgroundColor: C.cd,
                border: `1.5px solid ${C.gnb}`,
                padding: "22px 20px",
                opacity: sI,
                transform: `translateX(${(1 - sI) * -32}px)`,
              }}
            >
              <div style={ts(BF, 20, 800, C.gn, { letterSpacing: 1.2, marginBottom: 14 })}>RENCANA ✓</div>
              <svg width="100%" viewBox="0 0 260 150">
                <line x1={12} y1={120} x2={248} y2={120} stroke={C.r} strokeWidth={2.5} strokeDasharray="6 6" />
                <line x1={12} y1={30} x2={248} y2={30} stroke={C.gn} strokeWidth={2.5} strokeDasharray="6 6" />
                <path
                  d="M18 100 L66 86 L108 92 L152 60 L198 48 L242 28"
                  fill="none"
                  stroke={C.gn}
                  strokeWidth={6}
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray={100}
                  strokeDashoffset={100 - ei(f, 165, 198, 0, 100)}
                />
              </svg>
              <div style={ts(BF, 20, 600, C.mu, { marginTop: 10 })}>Aturan rapi</div>
            </div>

            <div
              style={{
                flex: 1,
                borderRadius: 28,
                backgroundColor: C.cd,
                border: `2px solid ${C.rb}`,
                padding: "22px 20px",
                opacity: sl,
                transform: `translateX(${(1 - sl) * 32}px)`,
                boxShadow: clickPulse ? "0 0 36px rgba(239,107,107,.24)" : "none",
              }}
            >
              <div style={ts(BF, 20, 800, C.r, { letterSpacing: 1.2, marginBottom: 14 })}>PANIK ✕</div>
              <svg width="100%" viewBox="0 0 260 150">
                <line x1={12} y1={42} x2={248} y2={42} stroke={C.g} strokeWidth={2} strokeDasharray="6 6" />
                <path
                  d="M18 42 L68 58 L108 38 L148 92 L188 76 L242 132"
                  fill="none"
                  stroke={C.r}
                  strokeWidth={6}
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray={100}
                  strokeDashoffset={100 - ei(f, 186, 214, 0, 100)}
                />
                {/* Ripple klik panik */}
                <circle cx={220} cy={120} r={clickPulse ? 24 : 10} fill="none" stroke={C.r} strokeWidth={3} opacity={clickPulse ? 0.8 : 0.3} />
                <circle cx={220} cy={120} r={7} fill={C.r} />
              </svg>
              <div style={ts(BF, 20, 600, C.r, { marginTop: 10 })}>SL digeser / klik asal</div>
            </div>
          </div>
        </div>
      )}
    </Box>
  );
};

// === SCENE 2: CANDLESTICK REAL + ANIMASI TANGAN MENYERET SL + SHAKE ===
const S2_CANDLES: readonly Candle[] = [
  [176, 152, 190, 162], [162, 138, 174, 148], [148, 130, 168, 160], [160, 142, 184, 178],
  [178, 164, 198, 170], [170, 162, 212, 202], [202, 186, 224, 194], [194, 188, 240, 228],
  [228, 214, 258, 246], [246, 232, 266, 238], [238, 228, 286, 276], [276, 262, 308, 298],
  [298, 278, 326, 316], [316, 296, 330, 306], [306, 298, 344, 334], [334, 324, 372, 362],
  [362, 344, 398, 386], [386, 370, 412, 378], [378, 372, 434, 424], [424, 416, 474, 462],
  [462, 446, 502, 492], [492, 478, 532, 520],
];

const S2_SHOW_AT = [
  8, 18, 28, 39, 50, 62, 74, 88, 102, 118, 134, 150, 166, 182, 198,
  226, 238, 249, 259, 274, 286, 298,
];

export const S2: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cIn = sp(f, fps, 0, 18, 290);
  const drag1 = ei(f, 215, 232, 0, 98);
  const drag2 = ei(f, 258, 274, 0, 98);
  const slY = 340 + drag1 + drag2;
  const dr = f >= 215;
  const rk = f < 220 ? "-1.0R" : f < 262 ? "-2.3R" : "-3.8R";
  const riskPct = f < 220 ? 26 : f < 262 ? 62 : 98;
  const shX = shake(f, 215, 238, 9) + shake(f, 258, 284, 12);
  const shY = shake(f, 215, 238, 5) * 0.7 + shake(f, 258, 284, 7) * 0.7;
  const wn = sp(f, fps, 174, 16, 300);
  const qt = sp(f, fps, 304, 16, 300);
  const showHand = f >= 205 && f <= 292;
  const handY = f < 215 ? slY + interpolate(f, [205, 215], [38, 0], CL) : slY;
  const zoom = 1 + ei(f, 170, 290, 0, 0.045);

  return (
    <Box o={interpolate(f, [351, 365], [1, 0], CL)}>
      <div style={{ transform: `translate(${shX}px, ${shY}px)`, width: "100%", textAlign: "center" }}>
        <Tag t={dr ? "STOP LOSS DIGESER!" : "RENCANA AWAL: RAPI"} c={dr ? C.r : C.g} mb={24} />

        {/* Kartu Candlestick Besar */}
        <div
          style={{
            width: "100%",
            borderRadius: 34,
            backgroundColor: C.cd,
            border: `2px solid ${dr ? C.rb : C.bd}`,
            padding: "26px 22px 18px",
            boxShadow: dr ? "0 20px 65px rgba(239,107,107,.24)" : "0 20px 60px rgba(0,0,0,.5)",
            transform: `translateY(${(1 - cIn) * 32}px)`,
            opacity: cIn,
            overflow: "hidden",
          }}
        >
          <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 14, padding: "0 10px" })}>
            <div style={fx("row", 10)}>
              <span style={ts(HF, 28, 800, C.tx, { letterSpacing: 1 })}>GOLD / XAUUSD</span>
              <span style={ts(BF, 20, 600, C.mu)}>M15</span>
            </div>
            <span
              style={{
                ...ts(HF, 24, 800, dr ? C.r : C.g),
                backgroundColor: dr ? C.rs : "rgba(212,175,55,.15)",
                border: `1.5px solid ${dr ? C.rb : C.bd}`,
                padding: "6px 18px",
                borderRadius: 999,
              }}
            >
              RISIKO {rk}
            </span>
          </div>

          <svg
            width="100%"
            viewBox="0 0 760 610"
            style={{ display: "block", transform: `scale(${zoom})`, transformOrigin: "55% 65%" }}
          >
            {/* Grid horizontal & sumbu Y */}
            {[76, 170, 255, 340, 438, 536].map((y, idx) => (
              <g key={y}>
                <line x1={12} y1={y} x2={690} y2={y} stroke="rgba(255,255,255,.07)" strokeWidth={1.5} />
                <text x={700} y={y + 6} fill="rgba(161,167,181,.6)" fontFamily={BF} fontSize={16} fontWeight={600}>
                  {idx === 0 ? "+2R" : idx === 1 ? "0R" : idx === 3 ? "-1R" : idx === 4 ? "-2R" : idx === 5 ? "-3.8R" : "-0.5R"}
                </text>
              </g>
            ))}

            {/* Zone TP */}
            <rect x={12} y={40} width={676} height={130} fill="rgba(52,211,153,.06)" />
            <line x1={12} y1={76} x2={690} y2={76} stroke={C.gn} strokeWidth={2.5} strokeDasharray="8 6" opacity={0.7} />
            <rect x={18} y={44} width={118} height={26} rx={8} fill={C.gns} stroke={C.gnb} strokeWidth={1.5} />
            <text x={77} y={62} textAnchor="middle" fill={C.gn} fontFamily={BF} fontSize={16} fontWeight={800}>TP +2.0R</text>

            {/* Zone Rugi Awal + Area Pelebaran Rugi */}
            <rect x={12} y={170} width={676} height={170} fill="rgba(239,107,107,.06)" />
            <rect x={12} y={340} width={676} height={Math.max(0, slY - 340)} fill="rgba(239,107,107,.24)" />

            {/* ENTRY Line + Badge terpisah di atas garis (tidak bertabrakan!) */}
            <line x1={12} y1={170} x2={690} y2={170} stroke={C.g} strokeWidth={2.5} strokeDasharray="10 8" />
            <rect x={18} y={132} width={104} height={30} rx={8} fill={C.bg} stroke={C.g} strokeWidth={2} />
            <text x={70} y={152} textAnchor="middle" fill={C.g} fontFamily={BF} fontSize={17} fontWeight={800}>ENTRY</text>

            {/* Garis SL awal yang ditinggalkan */}
            {dr && (
              <g>
                <line x1={12} y1={340} x2={690} y2={340} stroke="rgba(239,107,107,.4)" strokeWidth={2} strokeDasharray="6 6" />
                <text x={24} y={331} fill="rgba(239,107,107,.65)" fontFamily={BF} fontSize={16} fontWeight={700}>SL AWAL (-1.0R)</text>
              </g>
            )}

            {/* 22 Candlestick OHLC */}
            {S2_CANDLES.map(([o, h, l, c], i) => {
              const showAt = S2_SHOW_AT[i];
              if (f < showAt) return null;
              const p = sp(f, fps, showAt, 16, 360);
              const x = 32 + i * 29;
              const bull = c < o;
              const col = bull ? C.gn : C.r;
              return (
                <g key={i} opacity={p} transform={`translate(0, ${(1 - p) * -14})`}>
                  <line x1={x} y1={h} x2={x} y2={l} stroke={col} strokeWidth={2.8} />
                  <rect
                    x={x - 8}
                    y={Math.min(o, c)}
                    width={16}
                    height={Math.max(6, Math.abs(c - o))}
                    rx={2.5}
                    fill={col}
                  />
                </g>
              );
            })}

            {/* Garis SL aktif yang diseret */}
            <line x1={12} y1={slY} x2={690} y2={slY} stroke={C.r} strokeWidth={5} strokeDasharray="14 8" />
            <rect x={515} y={slY - 24} width={172} height={46} rx={23} fill={C.r} />
            <text x={601} y={slY + 8} textAnchor="middle" fill="#FFF" fontFamily={BF} fontSize={22} fontWeight={800}>
              SL {rk}
            </text>

            {/* Animasi ikon tangan/cursor menyeret SL */}
            {showHand && (
              <g transform={`translate(476, ${handY})`}>
                <circle cx={0} cy={0} r={26} fill="rgba(239,107,107,.28)" stroke={C.r} strokeWidth={2.5} />
                <path
                  d="M-5 -10 L-5 14 M5 -4 L5 10 M-12 4 L0 22 L12 4"
                  fill="none"
                  stroke="#FFF"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}
          </svg>
        </div>

        {/* Kartu meteran pelebaran risiko & teks momen di bawah chart */}
        <div
          style={{
            marginTop: 26,
            width: "100%",
            borderRadius: 28,
            backgroundColor: C.cd2,
            border: `1.5px solid ${dr ? C.rb : C.bs}`,
            padding: "22px 28px",
          }}
        >
          <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 12 })}>
            <span style={ts(BF, 22, 700, C.mu)}>Ukuran Rugi Jika Kena SL</span>
            <span style={ts(HF, 26, 800, dr ? C.r : C.a)}>{rk}</span>
          </div>
          <div style={{ width: "100%", height: 18, borderRadius: 99, backgroundColor: C.bs, overflow: "hidden", marginBottom: 18 }}>
            <div
              style={{
                height: "100%",
                width: `${ei(f, dr ? 215 : 0, dr ? 275 : 30, 26, riskPct)}%`,
                background: dr ? `linear-gradient(90deg,${C.a},${C.r})` : C.g,
                borderRadius: 99,
              }}
            />
          </div>

          <div style={{ minHeight: 62, ...fx("row", 0, { justifyContent: "center" }) }}>
            {f < 174 && (
              <div style={ts(HF, 36, 700, C.mu)}>Analisa rapi • SL terpasang</div>
            )}
            {f >= 174 && f < 304 && (
              <div style={ts(HF, 44, 700, C.a, { opacity: wn, transform: `translateY(${(1 - wn) * 18}px)` })}>
                Jari mulai gatal...
              </div>
            )}
            {f >= 304 && (
              <div style={ts(HF, 44, 800, C.tx, { fontStyle: "italic", opacity: qt, transform: `scale(${0.9 + 0.1 * qt})` })}>
                &ldquo;Bentar lagi juga balik...&rdquo;
              </div>
            )}
          </div>
        </div>
      </div>
    </Box>
  );
};
