import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BF, Box, C, CL, GT, HF, Bg, S1, S2, Tag, ab, fx, sp, ts } from "./scenesA";

const ORDS = [[85, "BUY", "Tanpa rencana"], [108, "SELL", "Lot ditambah"], [130, "BUY", "Tanpa stop loss"], [152, "OPEN", "Balas dendam"]] as const;
const S3: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const m = interpolate(f, [42, 82], [18, 96], CL), cap = sp(f, fps, 155, 14, 135);
  return (
    <Box o={interpolate(f, [248, 270], [1, 0], CL)}>
      <Tag t="JEBAKAN EMOSI" c={C.r} />
      <div style={{ width: "100%", borderRadius: 30, backgroundColor: C.cd, border: `1.5px solid ${C.rb}`, padding: "28px 34px", marginBottom: 32 }}>
        <div style={fx("row", 0, { justifyContent: "space-between", marginBottom: 20 })}>
          <span style={ts(BF, 30, 700, C.tx)}>Level Emosi</span>
          <span style={ts(HF, 36, 800, C.r)}>{Math.round(m)}%</span>
        </div>
        <div style={{ width: "100%", height: 24, borderRadius: 99, backgroundColor: C.bs, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${m}%`, borderRadius: 99, background: `linear-gradient(90deg,${C.g},${C.a},${C.r})` }} />
        </div>
      </div>
      <div style={fx("column", 18, { width: "100%", alignItems: "stretch" })}>
        {ORDS.map(([st, sd, ds], i) => {
          if (f < st) return null;
          const p = sp(f, fps, st, 14, 190);
          return (
            <div key={i} style={fx("row", 0, { justifyContent: "space-between", padding: "22px 30px", borderRadius: 24, backgroundColor: C.rs, border: `1.5px solid ${C.rb}`, opacity: p, transform: `translateX(${(1 - p) * (i % 2 ? 50 : -50)}px)` })}>
              <span style={ts(HF, 34, 800, C.r)}>{sd} GOLD</span>
              <span style={ts(BF, 30, 600, C.tx)}>{ds}</span>
            </div>
          );
        })}
      </div>
      {f >= 155 && <div style={{ marginTop: 42, textAlign: "center", ...ts(HF, 44, 700, C.tx, { lineHeight: 1.25 }), opacity: cap, transform: `translateY(${(1 - cap) * 24}px)` }}>Pengen buru-buru<br /><span style={GT}>balikin modal hari ini juga.</span></div>}
    </Box>
  );
};

const S4: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const st = interpolate(f, [78, 102], [0, 100], CL), dc = sp(f, fps, 123, 14, 140);
  const p1 = sp(f, fps, 177, 15, 130), p2 = sp(f, fps, 287, 15, 130), ne = sp(f, fps, 348, 13, 170);
  const rS = (bg: string, bdr: string, p: number): React.CSSProperties => fx("row", 24, { width: "100%", padding: "32px 34px", borderRadius: 28, backgroundColor: bg, border: bdr, marginBottom: 24, opacity: p, transform: `translateY(${(1 - p) * 30}px)` });
  const ic = (bg: string, c: string): React.CSSProperties => fx("row", 0, { width: 60, height: 60, borderRadius: "50%", backgroundColor: bg, color: c, fontSize: 34, fontWeight: 800, justifyContent: "center", flexShrink: 0 });
  return (
    <Box o={interpolate(f, [406, 420], [1, 0], CL)}>
      {f < 177 ? (
        <div style={{ width: "100%", textAlign: "center", opacity: interpolate(f, [164, 177], [1, 0], CL) }}>
          <div style={{ display: "inline-block" }}><Tag t="MARKET GOLD • GERAK CEPAT" /></div>
          <div style={ts(BF, 36, 600, C.mu, { marginBottom: 22 })}>Musuh terberat bukan</div>
          <div style={{ position: "relative", display: "inline-block", ...ts(HF, 68, 700, "rgba(245,245,247,.5)", { marginBottom: 56 }) }}>
            Grafik Market
            <div style={ab({ left: -10, top: "52%", height: 7, width: `${st * 1.04}%`, backgroundColor: C.r, borderRadius: 99 })} />
          </div>
          {f >= 123 && (
            <div style={{ padding: "38px 36px", borderRadius: 34, backgroundColor: C.cd, border: `2px solid ${C.g}`, boxShadow: "0 0 60px rgba(212,175,55,.2)", opacity: dc, transform: `scale(${0.9 + 0.1 * dc})` }}>
              <div style={ts(BF, 28, 600, C.mu, { marginBottom: 12, letterSpacing: 2, textTransform: "uppercase" })}>Melainkan</div>
              <div style={{ ...ts(HF, 66, 800, C.g, { lineHeight: 1.15 }), ...GT }}>DISIPLIN<br />SENDIRI.</div>
            </div>
          )}
        </div>
      ) : (
        <div style={{ width: "100%", textAlign: "center" }}>
          <div style={{ display: "inline-block" }}><Tag t="PERAN ROBOT TRADING" /></div>
          <div style={rS("rgba(255,255,255,.04)", `1.5px solid ${C.bs}`, p1)}>
            <div style={ic(C.rs, C.r)}>✕</div>
            <div style={ts(HF, 36, 700, C.mu, { textAlign: "left" })}>Bukan bikin kaya instan</div>
          </div>
          {f >= 287 && (
            <div style={{ ...rS(C.cd, `2px solid ${C.bd}`, p2), marginBottom: 56 }}>
              <div style={ic("rgba(212,175,55,.18)", C.gb)}>✓</div>
              <div style={ts(HF, 38, 700, C.tx, { textAlign: "left", lineHeight: 1.25 })}>Menjaga aturan tetap jalan</div>
            </div>
          )}
          {f >= 348 && <div style={{ ...ts(HF, 80, 800, C.g, { letterSpacing: 3 }), opacity: ne, transform: `scale(${1.14 - 0.14 * ne})`, ...GT }}>TANPA EMOSI.</div>}
        </div>
      )}
    </Box>
  );
};

const FTS = [[65, "01", "Hard Stop Loss & Take Profit", "Wajib terpasang di setiap posisi"], [156, "02", "Pengaturan Simpel", "Cukup atur risiko"], [249, "03", "Tanpa Drama Geser Garis", "Aturan jalan konsisten tanpa iseng"]] as const;
const S5: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const li = sp(f, fps, 0, 14, 105);
  return (
    <Box o={interpolate(f, [329, 343], [1, 0], CL)}>
      <div style={fx("column", 0, { marginBottom: 46, opacity: li, transform: `scale(${0.9 + 0.1 * li})` })}>
        <Img src={staticFile("logo.png")} style={{ width: 390, height: 290, objectFit: "contain", filter: "drop-shadow(0 10px 30px rgba(212,175,55,.28))" }} />
        <div style={ts(BF, 24, 700, C.mu, { marginTop: 18, letterSpacing: 4 })}>DIBUAT UNTUK DISIPLIN</div>
      </div>
      <div style={fx("column", 24, { width: "100%", alignItems: "stretch" })}>
        {FTS.map(([st, n, ti, sb]) => {
          if (f < st) return null;
          const p = sp(f, fps, st, 14, 135);
          return (
            <div key={n} style={fx("row", 26, { padding: "28px 32px", borderRadius: 28, backgroundColor: C.cd, border: `1.5px solid ${C.bd}`, opacity: p, transform: `translateY(${(1 - p) * 32}px)` })}>
              <div style={fx("row", 0, { ...ts(HF, 34, 800, C.g), backgroundColor: "rgba(212,175,55,.12)", width: 72, height: 72, borderRadius: 20, justifyContent: "center", flexShrink: 0 })}>{n}</div>
              <div style={{ textAlign: "left" }}>
                <div style={ts(HF, 34, 700, C.tx, { lineHeight: 1.2 })}>{ti}</div>
                <div style={ts(BF, 27, 400, C.mu, { marginTop: 6 })}>{sb}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Box>
  );
};

const S6: React.FC = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const w = sp(f, fps, 0, 15, 120), lg = sp(f, fps, 66, 14, 105), ct = sp(f, fps, 132, 13, 150);
  const pl = f >= 150 ? 1 + Math.sin((f - 150) / 7) * 0.03 : 1;
  return (
    <Box o={interpolate(f, [211, 229], [1, 0], CL)}>
      <div style={{ ...ts(BF, 26, 700, C.a), backgroundColor: "rgba(240,168,75,.12)", border: "1.5px solid rgba(240,168,75,.45)", padding: "16px 32px", borderRadius: 999, marginBottom: 56, textAlign: "center", opacity: w, transform: `translateY(${(1 - w) * -20}px)` }}>Ingat: Trading tetap berisiko tinggi</div>
      {f >= 66 && (
        <div style={fx("column", 0, { opacity: lg, transform: `scale(${0.92 + 0.08 * lg})` })}>
          <Img src={staticFile("logo.png")} style={{ width: 480, height: 357, objectFit: "contain", filter: "drop-shadow(0 14px 40px rgba(212,175,55,.32))" }} />
          <div style={ts(BF, 34, 600, C.tx, { marginTop: 42, textAlign: "center", lineHeight: 1.35 })}>Penasaran detailnya<br />secara realistis?</div>
        </div>
      )}
      {f >= 132 && <div style={{ marginTop: 48, padding: "28px 54px", borderRadius: 999, background: `linear-gradient(135deg,${C.gb},${C.g} 55%,${C.gd})`, ...ts(HF, 34, 800, "#111216", { letterSpacing: 1.8 }), boxShadow: "0 16px 50px rgba(212,175,55,.38)", opacity: ct, transform: `scale(${(0.9 + 0.1 * ct) * pl})` }}>CEK DETAIL DI LINK BIO</div>}
      <div style={ts(BF, 22, 400, "rgba(161,167,181,.78)", { marginTop: 44, textAlign: "center", lineHeight: 1.4, opacity: ct })}>Konten edukasi • Hasil masa lalu tidak menjamin profit di masa depan</div>
    </Box>
  );
};

export const AetherEngineVideo: React.FC = () => (
  <AbsoluteFill>
    <Bg />
    <Audio src={staticFile("vo.mp3")} volume={1} />
    <Sequence from={0} durationInFrames={263}><S1 /></Sequence>
    <Sequence from={263} durationInFrames={365}><S2 /></Sequence>
    <Sequence from={628} durationInFrames={270}><S3 /></Sequence>
    <Sequence from={898} durationInFrames={420}><S4 /></Sequence>
    <Sequence from={1318} durationInFrames={343}><S5 /></Sequence>
    <Sequence from={1661} durationInFrames={229}><S6 /></Sequence>
  </AbsoluteFill>
);
