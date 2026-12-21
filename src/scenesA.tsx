import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadM } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadI } from "@remotion/google-fonts/Inter";

export const { fontFamily: HF } = loadM("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: BF } = loadI("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });

export const C = {
  bg: "#0B0C10", cd: "rgba(22,24,31,0.88)", bd: "rgba(212,175,55,0.28)", bs: "rgba(255,255,255,0.08)",
  g: "#D4AF37", gb: "#F3DA82", gd: "#9D7B1D", tx: "#F5F5F7", mu: "#A1A7B5",
  r: "#EF6B6B", rs: "rgba(239,107,107,0.14)", rb: "rgba(239,107,107,0.45)", a: "#F0A84B",
};
export const CL = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const GT: React.CSSProperties = {
  backgroundImage: `linear-gradient(135deg,${C.gb},${C.g} 52%,${C.gd})`,
  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", color: C.g,
};
export const sp = (f: number, fps: number, d = 0, dg = 14, sf = 135) =>
  spring({ frame: Math.max(0, f - d), fps, config: { damping: dg, stiffness: sf } });
export const fx = (dir: "row" | "column", gap = 0, extra?: React.CSSProperties): React.CSSProperties =>
  ({ display: "flex", flexDirection: dir, alignItems: "center", gap, ...extra });
export const ts = (ff: string, s: number, w: number, c: string, x?: React.CSSProperties): React.CSSProperties =>
  ({ fontFamily: ff, fontSize: s, fontWeight: w, color: c, ...x });
export const ab = (x: React.CSSProperties): React.CSSProperties => ({ position: "absolute", ...x });

export const Bg: React.FC = () => {
  const f = useCurrentFrame(), { durationInFrames: D } = useVideoConfig();
  const dx = Math.sin(f / 90) * 40, dy = Math.cos(f / 110) * 35;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg, overflow: "hidden" }}>
      <div style={ab({ inset: 0, backgroundImage: "linear-gradient(rgba(212,175,55,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(212,175,55,.045) 1px,transparent 1px)", backgroundSize: "90px 90px" })} />
      <div style={ab({ width: 780, height: 780, borderRadius: "50%", top: 260 + dy, left: 150 + dx, background: "radial-gradient(circle,rgba(212,175,55,.16),rgba(212,175,55,.03) 48%,transparent 75%)" })} />
      <div style={ab({ width: 680, height: 680, borderRadius: "50%", bottom: 180 - dy, right: -120 - dx * 0.5, background: "radial-gradient(circle,rgba(212,175,55,.09),transparent 70%)" })} />
      <div style={ab({ inset: 0, background: "radial-gradient(circle at 50% 45%,transparent 35%,rgba(6,7,10,.75))" })} />
      <div style={ab({ top: 0, left: 0, right: 0, height: 6, backgroundColor: "rgba(255,255,255,.07)" })}>
        <div style={{ height: "100%", width: `${interpolate(f, [0, D], [0, 100], CL)}%`, background: `linear-gradient(90deg,${C.gd},${C.g},${C.gb})` }} />
      </div>
    </AbsoluteFill>
  );
};

export const Box: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => (
  <AbsoluteFill style={fx("column", 0, { padding: "190px 150px 310px 84px", justifyContent: "center", opacity: o })}>{children}</AbsoluteFill>
);

export const Tag: React.FC<{ t: string; c?: string }> = ({ t, c = C.g }) => (
  <div style={{ ...ts(BF, 24, 700, c, { letterSpacing: 3.5, textTransform: "uppercase" }), border: `1.5px solid ${c}55`, backgroundColor: `${c}14`, padding: "12px 26px", borderRadius: 999, marginBottom: 42 }}>{t}</div>
);

export const S1: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const en = sp(f, fps, 0, 15, 120), st = interpolate(f, [100, 128], [0, 100], CL);
  const sO = interpolate(f, [150, 162], [1, 0], CL), sI = sp(f, fps, 161, 13, 140), sl = sp(f, fps, 196, 12, 180);
  return (
    <Box o={interpolate(f, [249, 263], [1, 0], CL)}>
      {f < 162 ? (
        <div style={{ textAlign: "center", opacity: sO * en, transform: `translateY(${(1 - en) * 40}px) scale(${0.94 + 0.06 * en})` }}>
          <div style={{ display: "inline-block" }}><Tag t="REALITA TRADER GOLD" /></div>
          <div style={ts(HF, 52, 600, C.mu, { marginBottom: 24, lineHeight: 1.25 })}>Kebanyakan kalah<br />bukan karena gagal</div>
          <div style={{ position: "relative", display: "inline-block", ...ts(HF, 96, 800, C.tx, { letterSpacing: 2 }) }}>
            ANALISA.
            <div style={ab({ left: -14, top: "52%", height: 11, width: `${st * 1.06}%`, borderRadius: 99, backgroundColor: C.g, transform: "rotate(-4deg)", boxShadow: "0 0 24px rgba(212,175,55,.65)" })} />
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center", width: "100%" }}>
          <div style={ts(HF, 54, 600, C.mu, { marginBottom: 24, opacity: sI, transform: `translateY(${(1 - sI) * 30}px)` })}>Tapi karena...</div>
          <div style={{ ...ts(HF, 100, 800, C.g, { lineHeight: 1.06, letterSpacing: 1.5 }), opacity: sl, transform: `scale(${1.18 - 0.18 * sl})`, ...GT }}>TANGAN<br />SENDIRI.</div>
          <div style={{ width: interpolate(f, [202, 232], [0, 320], CL), height: 5, background: `linear-gradient(90deg,transparent,${C.g},transparent)`, margin: "36px auto 0", borderRadius: 99 }} />
        </div>
      )}
    </Box>
  );
};

export const S2: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const cIn = sp(f, fps, 0, 16, 110), lp = interpolate(f, [15, 295], [14, 100], CL);
  const slY = 290 + interpolate(f, [222, 255], [0, 96], CL) + interpolate(f, [265, 295], [0, 88], CL);
  const dr = f >= 220, rk = f < 228 ? "-1.0R" : f < 270 ? "-2.3R" : "-3.8R";
  const wn = sp(f, fps, 178, 14, 150), qt = sp(f, fps, 306, 14, 140);
  return (
    <Box o={interpolate(f, [351, 365], [1, 0], CL)}>
      <Tag t={dr ? "STOP LOSS DIGESER" : "RENCANA AWAL: RAPI"} c={dr ? C.r : C.g} />
      <div style={{ width: "100%", borderRadius: 34, backgroundColor: C.cd, border: `2px solid ${dr ? C.rb : C.bd}`, padding: "30px 26px 26px", boxShadow: dr ? "0 20px 60px rgba(239,107,107,.16)" : "0 20px 60px rgba(0,0,0,.45)", transform: `translateY(${(1 - cIn) * 45}px)`, opacity: cIn }}>
        <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 18, padding: "0 8px" })}>
          <span style={ts(BF, 28, 700, C.tx, { letterSpacing: 1.5 })}>GOLD / XAUUSD</span>
          <span style={{ ...ts(BF, 26, 700, dr ? C.r : C.g), backgroundColor: dr ? C.rs : "rgba(212,175,55,.14)", padding: "6px 18px", borderRadius: 999 }}>RISIKO {rk}</span>
        </div>
        <svg width="100%" viewBox="0 0 760 540" style={{ display: "block" }}>
          {[140, 290, 440].map((y) => <line key={y} x1={0} y1={y} x2={760} y2={y} stroke="rgba(255,255,255,.06)" strokeWidth={1.5} />)}
          <line x1={10} y1={140} x2={750} y2={140} stroke={C.g} strokeWidth={2.5} strokeDasharray="10 8" opacity={0.75} />
          <text x={20} y={128} fill={C.g} fontFamily={BF} fontSize={22} fontWeight={700}>ENTRY</text>
          <rect x={0} y={290} width={760} height={Math.max(0, slY - 290)} fill={C.rs} />
          {dr && <line x1={10} y1={290} x2={750} y2={290} stroke="rgba(239,107,107,.35)" strokeWidth={2} strokeDasharray="6 6" />}
          <path d="M20 140L110 118L195 158L280 185L365 256L430 278L510 340L580 370L660 436L725 456" fill="none" stroke={C.gb} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray={100} strokeDashoffset={100 - lp} />
          <line x1={10} y1={slY} x2={750} y2={slY} stroke={C.r} strokeWidth={4.5} strokeDasharray="14 8" />
          <rect x={565} y={slY - 24} width={180} height={46} rx={23} fill={C.r} />
          <text x={655} y={slY + 8} textAnchor="middle" fill="#FFF" fontFamily={BF} fontSize={22} fontWeight={800}>SL {rk}</text>
        </svg>
      </div>
      <div style={{ marginTop: 40, minHeight: 150, textAlign: "center" }}>
        {f >= 178 && f < 306 && <div style={ts(HF, 50, 700, C.a, { opacity: wn, transform: `translateY(${(1 - wn) * 20}px)` })}>Jari mulai gatel...</div>}
        {f >= 306 && <div style={ts(HF, 52, 700, C.tx, { fontStyle: "italic", opacity: qt, transform: `scale(${0.92 + 0.08 * qt})` })}>&ldquo;Bentar lagi juga balik...&rdquo;</div>}
      </div>
    </Box>
  );
};
