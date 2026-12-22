import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, HF, BF } from "./scenesA";

const lin = (f: number, a: number, b: number, x = 0, y = 1) => interpolate(f, [a, b], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const X = 12; // frame crossfade

type Label = { at: number; text: string; c?: string; y?: number; size?: number };
type Scene = {
  from: number; to: number; img: string; clip?: number; // clip = durasi klip (detik)
  zoom: [number, number]; pan?: [number, number, number, number]; origin?: string;
  fx?: "warm" | "red" | "rain" | "dust" | "night"; shakeAt?: number; labels: Label[];
};

// semua angka "at" = frame lokal scene
const SCENES: Scene[] = [
  { from: 0, to: 231, img: "s1", clip: 10.0, zoom: [1.0, 1.18], origin: "52% 45%", fx: "warm", labels: [{ at: 20, text: "Deposit $1.000", y: 250 }] },
  { from: 231, to: 357, img: "s2", zoom: [1.06, 1.2], origin: "52% 40%", fx: "warm", labels: [{ at: 4, text: "0,50 LOT", c: C.amber, size: 120 }, { at: 58, text: "“Sekali ini aja…”", y: 1290, size: 50 }] },
  { from: 357, to: 625, img: "s3", clip: 9.1, zoom: [1.0, 1.22], origin: "52% 40%", fx: "red", shakeAt: 84, labels: [{ at: 8, text: "Harga berlawanan $5", c: C.red, size: 54, y: 1290 }, { at: 84, text: "−$250", c: C.red, size: 170, y: 1100 }] },
  { from: 625, to: 829, img: "s4", clip: 10.0, zoom: [1.04, 1.24], origin: "50% 52%", fx: "rain", shakeAt: 115, labels: [{ at: 38, text: "Masuk lagi!", c: C.amber, y: 250 }, { at: 115, text: "KENA LAGI  −$250", c: C.red, y: 350 }] },
  { from: 829, to: 1123, img: "s5", clip: 10.0, zoom: [1.2, 1.0], origin: "60% 50%", fx: "dust", labels: [{ at: 20, text: "Saldo tinggal $500", c: C.red, y: 250 }, { at: 140, text: "Harus profit 100%", c: C.goldBright, y: 350 }] },
  { from: 1123, to: 1433, img: "s6", clip: 10.0, zoom: [1.0, 1.16], pan: [0, 0, 0, -40], origin: "50% 60%", fx: "dust", labels: [{ at: 8, text: "Besoknya…", y: 250 }, { at: 190, text: "Sekali salah:", y: 250 }, { at: 205, text: "MAKS. RUGI $10", c: C.goldBright, y: 350, size: 80 }] },
  { from: 1433, to: 1682, img: "s7", zoom: [1.14, 1.04], origin: "55% 45%", fx: "dust", labels: [{ at: 94, text: "LOT 0,02", c: C.green, y: 250, size: 120 }, { at: 120, text: "Rugi maks. $10", y: 390, size: 50 }] },
  { from: 1682, to: 1893, img: "s8", zoom: [1.0, 1.14], pan: [0, 0, -30, 0], origin: "58% 45%", fx: "night", labels: [{ at: 20, text: "Bisa tidur.", c: C.goldBright, y: 250 }, { at: 127, text: "Posisi: LOSS −$10", c: C.red, y: 350 }] },
  { from: 1893, to: 2040, img: "s9", zoom: [1.0, 1.1], origin: "50% 40%", fx: "warm", labels: [{ at: 4, text: "Pernah di posisi Raka?", c: C.goldBright, y: 250 }, { at: 72, text: "Ceritain di komentar 👇", y: 1200 }] },
];

const Particles: React.FC<{ kind: NonNullable<Scene["fx"]> }> = ({ kind }) => {
  const f = useCurrentFrame();
  const rain = kind === "rain";
  const color = kind === "red" ? "#FF6B6B" : kind === "night" ? "#BFD8FF" : rain ? "#BFD0E8" : "#FFE2A8";
  return (
    <AbsoluteFill>
      {Array.from({ length: rain ? 70 : 34 }).map((_, i) => {
        const speed = rain ? 45 + random(`v${i}`) * 25 : -(0.6 + random(`v${i}`) * 2);
        const y = (((random(`y${i}`) * 1920 + f * speed) % 1920) + 1920) % 1920;
        const size = 3 + random(`s${i}`) * 7;
        return <div key={i} style={{ position: "absolute", left: random(`x${i}`) * 1080 + Math.sin(f / 30 + i) * (rain ? 0 : 20), top: y, width: rain ? 2 : size, height: rain ? 50 : size, borderRadius: size, background: color, opacity: rain ? 0.28 : 0.45 }} />;
      })}
    </AbsoluteFill>
  );
};

const Shot: React.FC<{ s: Scene }> = ({ s }) => {
  const f = useCurrentFrame();
  const len = s.to - s.from;
  const t = lin(f, 0, len + X);
  const scale = s.clip ? 1 + 0.03 * t : s.zoom[0] + (s.zoom[1] - s.zoom[0]) * t;
  // klip yang lebih pendek dari scene diperlambat sedikit
  const rate = s.clip ? Math.min(1, (s.clip * 30) / (len + X + 2)) : 1;
  const [x0, y0, x1, y1] = (!s.clip && s.pan) || [0, 0, 0, 0];
  const k = s.shakeAt !== undefined && f >= s.shakeAt && f < s.shakeAt + 18 ? (s.shakeAt + 18 - f) * 1.6 : 0;
  const pulse = s.fx === "red" || s.fx === "rain" ? 0.18 + Math.sin(f / 6) * 0.1 : 0;
  return (
    <AbsoluteFill style={{ opacity: s.from === 0 ? 1 : lin(f, 0, X), overflow: "hidden", backgroundColor: C.bg }}>
      {s.clip ? (
        <OffthreadVideo muted playbackRate={rate} src={staticFile(`${s.img}.mp4`)} style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: s.origin, transform: `translate(${x0 + (x1 - x0) * t + Math.sin(f * 3.7) * k}px, ${y0 + (y1 - y0) * t + Math.cos(f * 4.3) * k}px) scale(${scale + k / 900})` }} />
      ) : (
        <Img src={staticFile(`${s.img}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: s.origin, transform: `translate(${x0 + (x1 - x0) * t + Math.sin(f * 3.7) * k}px, ${y0 + (y1 - y0) * t + Math.cos(f * 4.3) * k}px) scale(${scale + k / 900})` }} />
      )}
      {pulse > 0 && <AbsoluteFill style={{ boxShadow: "inset 0 0 260px 60px rgba(220,30,30,1)", opacity: pulse }} />}
      {s.fx && !s.clip && <Particles kind={s.fx} />}
      <AbsoluteFill style={{ background: "linear-gradient(rgba(5,6,10,.6), transparent 20%, transparent 62%, rgba(5,6,10,.85))" }} />
      {s.shakeAt !== undefined && <AbsoluteFill style={{ background: "#FF2A2A", opacity: f >= s.shakeAt ? lin(f, s.shakeAt, s.shakeAt + 9, 0.45, 0) : 0 }} />}
      {s.labels.map((l, i) => {
        const next = s.labels.find((o, j) => j > i && (o.y ?? 1160) === (l.y ?? 1160));
        if (f < l.at || (next && f >= next.at)) return null;
        const p = lin(f, l.at, l.at + 8);
        return (
          <div key={i} style={{ position: "absolute", top: l.y ?? 1160, left: 60, right: 60, textAlign: "center", opacity: p, transform: `scale(${1.25 - 0.25 * p})`, fontFamily: HF, fontWeight: 800, fontSize: l.size ?? 68, color: l.c ?? C.text, textShadow: "0 4px 18px rgba(0,0,0,.95), 0 0 50px rgba(0,0,0,.8)" }}>
            {l.text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const CUES: [number, number, string][] = [
  [0.36, 2.0, "Raka baru deposit seribu dolar."], [3.05, 6.6, "Malam itu dia lihat emas lagi kencang, dan dia yakin banget."],
  [7.69, 8.9, "Dia buka 0,5 lot."], [9.61, 10.5, "\"Sekali ini aja,\" katanya."], [11.91, 13.9, "Harga gerak 5 dolar berlawanan."],
  [14.73, 17.6, "250 dolar... hilang."], [20.84, 21.9, "Raka nggak terima."], [22.05, 23.8, "Dia masuk lagi, lotnya sama."], [24.68, 25.6, "Kena lagi."],
  [27.62, 29.9, "Dua kali klik, modalnya tinggal setengah."], [30.73, 34.6, "Dan buat balik ke seribu, sekarang dia harus profit 100%."],
  [37.45, 39.6, "Besoknya, Raka nggak nyari sinyal baru."], [40.1, 42.8, "Dia ambil kertas, terus nulis satu aturan:"], [43.75, 46.8, "sekali salah, maksimal rugi 10 dolar."],
  [47.75, 49.2, "Dengan jarak stop loss yang sama,"], [49.54, 52.3, "lotnya cuma 0,02."], [53.29, 54.8, "Kecil? Iya."],
  [56.07, 59.2, "Tapi malam itu, pertama kalinya dia bisa tidur,"], [59.94, 62.0, "walaupun posisinya loss."],
  [63.11, 64.95, "Kalau kamu pernah ada di posisi Raka,"], [65.51, 66.5, "ceritain di komentar."],
];

const Caption = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hit = CUES.find(([a, b]) => f >= a * fps && f <= b * fps + 6);
  if (!hit) return null;
  const words = hit[2].split(" ");
  const active = Math.min(words.length - 1, Math.floor(lin(f, hit[0] * fps, hit[1] * fps, 0, words.length)));
  return (
    <div style={{ position: "absolute", bottom: 365, left: 84, right: 150, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, padding: "14px 24px", borderRadius: 18, background: "rgba(7,8,12,0.95)", border: `1.5px solid ${C.gold}73` }}>
        {words.map((w, i) => (
          <span key={i} style={{ fontFamily: HF, fontWeight: 800, fontSize: 40, borderRadius: 8, padding: "2px 6px", color: i === active ? C.bg : C.text, background: i === active ? C.goldBright : "transparent" }}>{w}</span>
        ))}
      </div>
    </div>
  );
};

const Hud = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 0, left: 0, height: 8, width: `${(f / D) * 100}%`, background: C.gold }} />
      <div style={{ position: "absolute", top: 112, left: 84, right: 150, height: 80, borderRadius: 18, border: `1.5px solid ${C.gold}88`, background: "rgba(11,13,18,0.82)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", fontFamily: HF, fontWeight: 800, fontSize: 28 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 12, color: C.goldBright }}>
          <span style={{ width: 62, height: 58, overflow: "hidden", display: "block" }}>
            <Img src={staticFile("logo.png")} style={{ width: 62, height: 76, objectFit: "cover", objectPosition: "top" }} />
          </span>
          AETHER ENGINE
        </span>
        <span style={{ color: C.text }}>CERITA RAKA</span>
      </div>
      <div style={{ position: "absolute", bottom: 300, left: 84, right: 150, textAlign: "center", fontFamily: BF, fontSize: 26, color: "#D6D9E2", textShadow: "0 2px 8px #000" }}>Cerita ilustrasi • Trading berisiko tinggi</div>
    </AbsoluteFill>
  );
};
const SFX: [number, string][] = [[231, "whoosh"], [441, "thud"], [625, "whoosh"], [740, "thud"], [999, "thud"], [1193, "pop"], [1433, "whoosh"], [1527, "chime"], [1682, "whoosh"], [1893, "chime"]];

export const AetherEngineVideo: React.FC = () => (
  <AbsoluteFill>
    <Audio src={staticFile("vo.mp3")} />
    {SCENES.map((s) => <Sequence key={s.img} from={s.from} durationInFrames={s.to - s.from + X}><Shot s={s} /></Sequence>)}
    {SFX.map(([at, n]) => <Sequence key={at} from={at} durationInFrames={30}><Audio src={staticFile(`sfx/${n}.mp3`)} volume={0.45} /></Sequence>)}
    <Hud />
    <Caption />
  </AbsoluteFill>
);
