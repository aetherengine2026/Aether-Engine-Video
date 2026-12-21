import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadM } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadI } from "@remotion/google-fonts/Inter";

export const { fontFamily: HF } = loadM("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: BF } = loadI("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });

export const C = {
  bg: "#0B0C10",
  cd: "rgba(18,20,27,0.94)",
  cd2: "rgba(12,14,20,0.90)",
  bd: "rgba(212,175,55,0.34)",
  g: "#D4AF37",
  gb: "#F3DA82",
  gd: "#9D7B1D",
  tx: "#F5F5F7",
  mu: "#A1A7B5",
  r: "#EF6B6B",
  rs: "rgba(239,107,107,0.18)",
  rb: "rgba(239,107,107,0.55)",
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

export const sp = (f: number, fps: number, d = 0, dg = 18, sf = 300) =>
  spring({ frame: Math.max(0, f - d), fps, config: { damping: dg, stiffness: sf } });

export const ei = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { ...CL, easing: Easing.out(Easing.cubic) });

export const shake = (f: number, a: number, b: number, amp = 9) =>
  f >= a && f <= b ? Math.sin(f * 3.1) * amp * interpolate(f, [a, b], [1, 0], CL) : 0;

export const ab = (x: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...x });
export const fx = (dir: "row" | "column", gap = 0, extra?: React.CSSProperties): React.CSSProperties =>
  ({ display: "flex", flexDirection: dir, alignItems: "center", gap, ...extra });
export const ts = (ff: string, s: number, w: number, c: string, x?: React.CSSProperties): React.CSSProperties =>
  ({ fontFamily: ff, fontSize: s, fontWeight: w, color: c, ...x });

type Candle = readonly [number, number, number, number];
const BG_CANDLES: readonly Candle[] = (() => {
  const arr: Candle[] = [];
  let p = 520;
  for (let i = 0; i < 44; i++) {
    const o = p;
    const c = Math.max(180, Math.min(840, o + Math.sin(i * 0.75) * 62 + Math.cos(i * 1.4) * 36));
    arr.push([o, Math.min(o, c) - 24, Math.max(o, c) + 24, c]);
    p = c;
  }
  return arr;
})();

export const Bg: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const pan = (f * 1.3) % 48;
  const dx = Math.sin(f / 48) * 42;
  const dy = Math.cos(f / 60) * 35;
  const danger = f >= 240 && f < 735;

  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      <div
        style={ab({
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(212,175,55,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.05) 1px,transparent 1px)",
          backgroundSize: "72px 72px",
          backgroundPosition: `${-pan}px 0px`,
        })}
      />
      <div
        style={ab({
          width: 840,
          height: 840,
          borderRadius: "50%",
          top: 220 + dy,
          left: 110 + dx,
          background: `radial-gradient(circle,${danger ? "rgba(239,107,107,.17)" : "rgba(212,175,55,.17)"},transparent 72%)`,
        })}
      />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={ab({ inset: 0, opacity: danger ? 0.25 : 0.2 })}>
        <g transform={`translate(${-pan * 1.4}, 210)`}>
          {BG_CANDLES.map(([o, h, l, c], i) => {
            const col = c < o ? (danger ? C.a : C.g) : C.r;
            const yShift = 200 + Math.sin(f / 38 + i * 0.5) * 20;
            return (
              <g key={i}>
                <line x1={i * 32} y1={h + yShift} x2={i * 32} y2={l + yShift} stroke={col} strokeWidth={2.5} opacity={0.85} />
                <rect x={i * 32 - 9} y={Math.min(o, c) + yShift} width={18} height={Math.max(8, Math.abs(c - o))} rx={2} fill={col} opacity={0.55} />
              </g>
            );
          })}
        </g>
      </svg>
      <div style={ab({ inset: 0, background: "radial-gradient(ellipse at 47% 48%,rgba(11,12,16,.24) 26%,rgba(6,7,10,.82) 100%)" })} />
      <div style={ab({ top: 0, left: 0, right: 0, height: 7, backgroundColor: "rgba(255,255,255,.08)" })}>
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

export const Box: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => (
  <AbsoluteFill style={fx("column", 0, { padding: "200px 150px 320px 84px", justifyContent: "center", opacity: o })}>
    {children}
  </AbsoluteFill>
);

export const Tag: React.FC<{ t: string; c?: string; mb?: number }> = ({ t, c = C.g, mb = 18 }) => (
  <div
    style={{
      ...ts(BF, 20, 700, c, { letterSpacing: 2.8, textTransform: "uppercase" }),
      border: `1.5px solid ${c}66`,
      backgroundColor: `${c}18`,
      padding: "9px 20px",
      borderRadius: 999,
      marginBottom: mb,
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
    }}
  >
    <span style={{ width: 9, height: 9, borderRadius: "50%", backgroundColor: c }} />
    {t}
  </div>
);

export const TopHud: React.FC = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames: D } = useVideoConfig();
  const sec = Math.min(62, Math.floor(f / fps));
  const tot = Math.floor(D / fps);
  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const [idx, label, col] =
    f < 240 ? [0, "HOOK NEWS", C.g] :
    f < 540 ? [1, "SPIKE & SLIPPAGE", C.r] :
    f < 735 ? [2, "LOT BAHAYA", C.r] :
    f < 1095 ? [3, "REBATE IB", C.a] :
    f < 1455 ? [4, "OVERTRADE", C.r] : [5, "AETHER ENGINE", C.gb];

  return (
    <div
      style={ab({
        top: 112,
        left: 84,
        right: 150,
        height: 64,
        borderRadius: 20,
        backgroundColor: "rgba(16,18,24,0.9)",
        border: `1.5px solid ${col}44`,
        padding: "0 20px",
        ...fx("row", 0, { justifyContent: "space-between" }),
      })}
    >
      <div style={fx("row", 10)}>
        <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: col }} />
        <span style={ts(HF, 20, 800, C.tx)}>XAUUSD</span>
      </div>
      <div style={fx("row", 6)}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            style={{
              width: i === idx ? 30 : 14,
              height: 6,
              borderRadius: 99,
              backgroundColor: i < idx ? C.gd : i === idx ? col : "rgba(255,255,255,.15)",
            }}
          />
        ))}
      </div>
      <div style={fx("row", 10)}>
        <span style={{ ...ts(BF, 16, 800, col), backgroundColor: `${col}1C`, padding: "4px 10px", borderRadius: 8 }}>{label}</span>
        <span style={ts(BF, 17, 600, C.mu)}>{fmt(sec)}/{fmt(tot)}</span>
      </div>
    </div>
  );
};

// Subtitle dikunci ke transkrip asli vo.wav (00:00 - 01:02 @ 30fps)
const SUBS: readonly (readonly [number, number, string])[] = [
  [0, 145, "Jujur aja, kenapa IB hobi teriak gas news?"],
  [145, 250, "NFP, CPI, PPI, atau FOMC."],
  [250, 395, "Spread melebar, slippage gila-gilaan."],
  [395, 540, "Candle naik turun dalam hitungan detik."],
  [540, 735, "Klik buy-sell lot gede pas news = bahaya."],
  [735, 925, "Buat IB? Biru atau merah, rebate tetap jalan."],
  [925, 1095, "Lot kamu buka = komisi masuk kantong mereka."],
  [1095, 1275, "Semakin sering overtrade, makin tebal komisi."],
  [1275, 1455, "Hati-hati ajakan entry volatilitas ekstrem."],
  [1455, 1645, "Bukan ikut ramean — aturan & risiko terkontrol."],
  [1645, 1765, "Aether Engine: hard SL & disiplin tanpa emosi."],
  [1765, 1858, "Berisiko tinggi. Cek detail di link bio."],
];

export const Subs: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const row = SUBS.find(([a, b]) => f >= a && f < b);
  if (!row) return null;
  const [a, b, txt] = row;
  const p = sp(f, fps, a, 18, 340);
  const out = interpolate(f, [b - 6, b], [1, 0], CL);

  return (
    <div
      style={ab({
        bottom: 220,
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
          padding: "14px 26px",
          borderRadius: 20,
          backgroundColor: "rgba(11,12,16,0.94)",
          border: "1.5px solid rgba(212,175,55,0.36)",
          ...ts(HF, 30, 700, C.tx, { textAlign: "center", lineHeight: 1.22 }),
        }}
      >
        {txt}
      </div>
    </div>
  );
};

// S1 (00:00 - 00:08): Hook + 4 News Pill + Impact Bar
export const S1: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tags = ["NFP", "CPI", "PPI", "FOMC"];
  return (
    <Box>
      <div style={{ width: "100%", textAlign: "center" }}>
        <Tag t="IB &quot;GAS NEWS&quot;" />
        <div style={{ ...ts(HF, 60, 800, C.tx, { lineHeight: 1.08, marginBottom: 24 }), ...GT }}>
          KENAPA SELALU
          <br />
          DISURUH ENTRY?
        </div>
        <div style={fx("row", 14, { justifyContent: "center", flexWrap: "wrap", marginBottom: 24 })}>
          {tags.map((t, i) => {
            const p = sp(f, fps, 18 + i * 24, 17, 320);
            return (
              <div
                key={t}
                style={{
                  padding: "14px 26px",
                  borderRadius: 999,
                  backgroundColor: C.cd,
                  border: `1.5px solid ${C.g}`,
                  ...ts(HF, 28, 800, C.gb),
                  opacity: p,
                  transform: `scale(${0.86 + 0.14 * p})`,
                }}
              >
                {t}
              </div>
            );
          })}
        </div>
        <div style={{ width: "100%", borderRadius: 28, backgroundColor: C.cd, border: `1.5px solid ${C.bd}`, padding: "22px" }}>
          <div style={fx("row", 12, { justifyContent: "space-between" })}>
            {[["Spread", "MELEBAR", C.r], ["Slippage", "LIAR", C.a], ["Rebate IB", "AKTIF", C.g]].map(([k, v, col]) => (
              <div key={k} style={{ flex: 1, padding: "14px 10px", borderRadius: 18, backgroundColor: C.cd2, border: `1.5px solid ${col}44` }}>
                <div style={ts(BF, 16, 600, C.mu)}>{k}</div>
                <div style={ts(HF, 21, 800, col, { marginTop: 4 })}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Box>
  );
};

// S2 (00:08 - 00:18): Spike & Spread Melebar + Candle Naik Turun
export const S2: React.FC = () => {
  const f = useCurrentFrame();
  const prog = ei(f, 5, 160, 0, 100);
  const spread = ei(f, 20, 220, 14, 98);
  const shX = shake(f, 95, 175, 10);
  return (
    <Box>
      <div style={{ width: "100%", textAlign: "center", transform: `translateX(${shX}px)` }}>
        <Tag t="SPREAD &amp; SLIPPAGE" c={C.r} />
        <div style={{ width: "100%", borderRadius: 32, backgroundColor: C.cd, border: `2px solid ${C.rb}`, padding: "24px", marginBottom: 22 }}>
          <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 12 })}>
            <span style={ts(HF, 24, 800, C.tx)}>XAUUSD • NEWS SPIKE</span>
            <span style={{ ...ts(BF, 20, 800, C.r), backgroundColor: C.rs, padding: "5px 14px", borderRadius: 99 }}>EXTREM</span>
          </div>
          <svg width="100%" viewBox="0 0 700 320" style={{ display: "block" }}>
            <rect x={10} y={160 - spread} width={680} height={spread * 2} fill="rgba(239,107,107,.16)" />
            <line x1={10} y1={160 - spread} x2={690} y2={160 - spread} stroke={C.r} strokeWidth={3} strokeDasharray="10 7" />
            <line x1={10} y1={160 + spread} x2={690} y2={160 + spread} stroke={C.r} strokeWidth={3} strokeDasharray="10 7" />
            <path d="M20 175 L115 160 L205 190 L290 42 L365 290 L445 82 L530 250 L615 120 L680 215" fill="none" stroke={C.gb} strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 - prog} />
          </svg>
        </div>
        <div style={{ width: "100%", borderRadius: 24, backgroundColor: C.rs, border: `1.5px solid ${C.rb}`, padding: "20px 24px", ...fx("row", 0, { justifyContent: "space-between" }) }}>
          <span style={ts(HF, 25, 800, C.tx)}>Eksekusi meleset</span>
          <span style={ts(HF, 25, 800, C.r)}>SLIPPAGE ✕</span>
        </div>
      </div>
    </Box>
  );
};

// S3 (00:18 - 00:24.5): Bahaya Lot Gede Pas News
export const S3: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = sp(f, fps, 0, 17, 320);
  const shX = shake(f, 35, 110, 9);
  return (
    <Box>
      <div style={{ width: "100%", textAlign: "center", opacity: p, transform: `translateX(${shX}px)` }}>
        <Tag t="LOT BESAR PAS NEWS" c={C.r} />
        <div style={{ width: "100%", borderRadius: 32, backgroundColor: C.cd, border: `2px solid ${C.rb}`, padding: "30px 24px", marginBottom: 20 }}>
          <div style={ts(BF, 20, 700, C.mu)}>Risk Per Klik</div>
          <div style={{ ...ts(HF, 84, 800, C.r, { lineHeight: 1.08 }) }}>HIGH LOT</div>
          <div style={{ marginTop: 18, ...fx("row", 12, { justifyContent: "center" }) }}>
            <span style={{ padding: "10px 20px", borderRadius: 14, backgroundColor: C.rs, color: C.r, ...ts(HF, 22, 800, C.r) }}>BUY / SELL NEKAT</span>
            <span style={{ padding: "10px 20px", borderRadius: 14, backgroundColor: "rgba(255,255,255,.06)", color: C.tx, ...ts(HF, 22, 700, C.tx) }}>MARGIN CALL</span>
          </div>
        </div>
        <div style={{ ...ts(HF, 38, 800, C.tx) }}>Buat trader? <span style={{ color: C.r }}>Bahaya banget.</span></div>
      </div>
    </Box>
  );
};

// S4 (00:24.5 - 00:36.5): Rebate IB (Biru / Merah Tetap Jalan)
export const S4: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rebate = Math.round(ei(f, 8, 330, 120, 4850));
  const logs = [
    [15, "1.0 LOT", "AKUN MERAH", C.r],
    [110, "2.5 LOT", "AKUN BIRU", C.gn],
    [205, "4.0 LOT", "STOP OUT", C.r],
  ] as const;
  return (
    <Box>
      <div style={{ width: "100%", textAlign: "center" }}>
        <Tag t="KOMISI IB (REBATE)" c={C.a} />
        <div style={{ width: "100%", borderRadius: 32, backgroundColor: C.cd, border: `2px solid ${C.bd}`, padding: "26px 24px", marginBottom: 20 }}>
          <div style={ts(BF, 20, 700, C.mu)}>Masuk kantong IB</div>
          <div style={{ ...ts(HF, 88, 800, C.g, { lineHeight: 1.08 }), ...GT }}>+${rebate}</div>
        </div>
        <div style={fx("column", 14, { width: "100%", alignItems: "stretch" })}>
          {logs.map(([st, lot, stt, col], i) => {
            if (f < st) return null;
            const p = sp(f, fps, st, 16, 320);
            return (
              <div
                key={i}
                style={{
                  ...fx("row", 0, {
                    justifyContent: "space-between",
                    padding: "18px 24px",
                    borderRadius: 22,
                    backgroundColor: C.cd2,
                    border: `1.5px solid ${col}55`,
                    opacity: p,
                    transform: `translateY(${(1 - p) * 18}px)`,
                  }),
                }}
              >
                <span style={ts(HF, 26, 800, C.tx)}>{lot}</span>
                <span style={ts(BF, 22, 800, col)}>{stt} → REBATE ✓</span>
              </div>
            );
          })}
        </div>
      </div>
    </Box>
  );
};

// S5 (00:36.5 - 00:48.5): Overtrade vs Drawdown
export const S5: React.FC = () => {
  const f = useCurrentFrame();
  const eq = ei(f, 10, 310, 0, 100);
  const shX = shake(f, 95, 160, 8);
  return (
    <Box>
      <div style={{ width: "100%", textAlign: "center", transform: `translateX(${shX}px)` }}>
        <Tag t="JEBAKAN OVERTRADE" c={C.r} />
        <div style={{ width: "100%", borderRadius: 32, backgroundColor: C.cd, border: `2px solid ${C.rb}`, padding: "24px", marginBottom: 22 }}>
          <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 10 })}>
            <span style={ts(BF, 20, 700, C.mu)}>Saldo Trader</span>
            <span style={ts(HF, 22, 800, C.r)}>DRAWDOWN ↘</span>
          </div>
          <svg width="100%" viewBox="0 0 700 260" style={{ display: "block" }}>
            {[50, 130, 210].map((y) => (
              <line key={y} x1={12} y1={y} x2={688} y2={y} stroke="rgba(255,255,255,.07)" strokeWidth={1.5} />
            ))}
            <path d="M18 46 L140 46 L210 105 L310 92 L410 165 L525 152 L680 232" fill="none" stroke={C.r} strokeWidth={6} strokeLinecap="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 - eq} />
          </svg>
        </div>
        <div style={{ ...ts(HF, 40, 800, C.tx, { lineHeight: 1.18 }) }}>
          Semakin sering overtrade,
          <br />
          <span style={{ color: C.r }}>semakin tebal komisi IB.</span>
        </div>
      </div>
    </Box>
  );
};

// S6 (00:48.5 - 00:58.5): Standar Aether Engine (Padat, isi kekosongan sebelum CTA)
export const S6: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pts = [
    ["01", "Hard Stop Loss & TP", "Wajib terpasang"],
    ["02", "Atur Risiko", "Tanpa lot nekat"],
    ["03", "Eksekusi Disiplin", "Tanpa emosi"],
  ];
  return (
    <Box>
      <div style={{ width: "100%", textAlign: "center" }}>
        <Tag t="STANDAR AETHER ENGINE" />
        <div style={fx("column", 16, { width: "100%", alignItems: "stretch", marginBottom: 22 })}>
          {pts.map(([n, t, s], i) => {
            const p = sp(f, fps, i * 35, 17, 300);
            return (
              <div
                key={n}
                style={{
                  ...fx("row", 18, {
                    padding: "22px 24px",
                    borderRadius: 26,
                    backgroundColor: C.cd,
                    border: `1.5px solid ${C.bd}`,
                    opacity: p,
                    transform: `translateY(${(1 - p) * 20}px)`,
                  }),
                }}
              >
                <span style={{ ...ts(HF, 24, 800, C.g), backgroundColor: "rgba(212,175,55,.15)", padding: "8px 14px", borderRadius: 12 }}>{n}</span>
                <div style={{ textAlign: "left" }}>
                  <div style={ts(HF, 30, 800, C.tx)}>{t}</div>
                  <div style={ts(BF, 21, 500, C.mu)}>{s}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ ...ts(HF, 38, 800, C.gb) }}>Bukan jual mimpi profit instan.</div>
      </div>
    </Box>
  );
};

// S7 (00:58.5 - 01:02): Hero Logo + Disclaimer + CTA
export const S7: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = sp(f, fps, 0, 18, 280);
  const pl = 1 + Math.sin(f / 6) * 0.03;
  return (
    <Box>
      <div style={{ width: "100%", textAlign: "center", opacity: p, transform: `scale(${0.92 + 0.08 * p})` }}>
        <div
          style={{
            ...ts(BF, 22, 700, C.a),
            backgroundColor: "rgba(240,168,75,.14)",
            border: "1.5px solid rgba(240,168,75,.45)",
            padding: "12px 24px",
            borderRadius: 999,
            display: "inline-block",
            marginBottom: 22,
          }}
        >
          Trading tetap berisiko tinggi
        </div>
        <div>
          <Img src={staticFile("logo.png")} style={{ width: 320, height: 235, objectFit: "contain", filter: "drop-shadow(0 14px 36px rgba(212,175,55,.35))" }} />
        </div>
        <div
          style={{
            marginTop: 26,
            padding: "22px 42px",
            borderRadius: 999,
            background: `linear-gradient(135deg,${C.gb},${C.g} 55%,${C.gd})`,
            ...ts(HF, 30, 800, "#111216"),
            display: "inline-block",
            transform: `scale(${pl})`,
          }}
        >
          CEK DETAIL DI LINK BIO →
        </div>
      </div>
    </Box>
  );
};
