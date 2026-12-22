import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, CL, HF, BF } from "./scenesA";

const lin = (f: number, a: number, b: number, x = 0, y = 1) => interpolate(f, [a, b], [x, y], CL);

const Pop: React.FC<{ d?: number; children: React.ReactNode }> = ({ d = 0, children }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f - d, fps, config: { damping: 12, stiffness: 180, mass: 0.7 } });
  return <div style={{ opacity: f < d ? 0 : Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * p})` }}>{children}</div>;
};
const T: React.FC<{ s?: number; c?: string; children: React.ReactNode }> = ({ s = 90, c = C.text, children }) => (
  <div style={{ fontFamily: HF, fontWeight: 800, fontSize: s, color: c, textAlign: "center", lineHeight: 1.1 }}>{children}</div>
);
const Box: React.FC<{ c?: string; children: React.ReactNode }> = ({ c = C.gold, children }) => (
  <div style={{ width: 760, boxSizing: "border-box", padding: "28px 34px", borderRadius: 30, background: C.surface, border: `3px solid ${c}`, boxShadow: `0 0 50px ${c}33` }}>{children}</div>
);
const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top: 220, left: 84, width: 846, height: 1140, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 40, transform: `scale(${1 + f * 0.0002})` }}>
      {children}
    </div>
  );
};

// garis harga: up = naik, down = berlawanan
const Line: React.FC<{ up: boolean; from?: number; dur?: number }> = ({ up, from = 0, dur = 80 }) => {
  const f = useCurrentFrame();
  const d = Array.from({ length: 29 }, (_, i) => {
    const base = up ? 340 - i * 10 : 70 + i * 10;
    return `${i ? "L" : "M"}${i * 30},${base + (random(`p${i}`) - 0.5) * 60}`;
  }).join(" ");
  return (
    <svg width="840" height="420">
      <path d={d} fill="none" stroke={up ? C.green : C.red} strokeWidth="9" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - lin(f, from, from + dur)} />
    </svg>
  );
};

// frame lokal tiap scene
const Deposit = () => (
  <Stage>
    <T s={110} c={C.goldBright}>RAKA</T>
    <Box><T s={44} c={C.muted}>BARU DEPOSIT</T><T s={140}>$1.000</T></Box>
    <Line up from={90} />
    <Pop d={170}><T s={76} c={C.green}>"Yakin banget." 😎</T></Pop>
  </Stage>
);
const BigLot = () => {
  const f = useCurrentFrame();
  return (
    <Stage>
      <T s={60} c={C.muted}>DIA BUKA</T>
      <T s={240} c={C.amber}>{lin(f, 0, 30, 0.01, 0.5).toFixed(2)}</T>
      <T s={70}>LOT</T>
      <Pop d={57}><Box c={C.amber}><T s={66}>"Sekali ini aja."</T></Box></Pop>
    </Stage>
  );
};
const Loss = () => {
  const f = useCurrentFrame();
  return (
    <Stage>
      <T c={C.red}>BERLAWANAN $5</T>
      <Line up={false} dur={75} />
      <Pop d={84}><Box c={C.red}><T s={150} c={C.red}>−$250</T><T s={44}>0,50 lot × $5</T></Box></Pop>
      {f >= 156 && <Pop d={156}><T s={70} c={C.muted}>Hilang.</T></Pop>}
    </Stage>
  );
};
const Revenge = () => {
  const f = useCurrentFrame();
  const shake = f >= 115 && f < 140 ? Math.sin(f * 4) * 18 : 0;
  return (
    <Stage>
      <div style={{ transform: `translateX(${shake}px)` }}><T s={170}>{f >= 115 ? "💥" : "😤"}</T></div>
      <T c={C.amber}>NGGAK TERIMA</T>
      <Pop d={38}><Box c={C.amber}><T s={60}>Masuk lagi: 0,50 lot</T></Box></Pop>
      <Pop d={115}><Box c={C.red}><T s={100} c={C.red}>KENA LAGI</T><T s={60} c={C.red}>−$250</T></Box></Pop>
    </Stage>
  );
};
const Half = () => {
  const f = useCurrentFrame();
  const bal = Math.round(lin(f, 10, 60, 1000, 500));
  return (
    <Stage>
      <Box c={C.red}><T s={44} c={C.muted}>SALDO RAKA</T><T s={150} c={C.red}>${bal}</T></Box>
      <div style={{ width: 760, height: 56, borderRadius: 28, background: "#222733", overflow: "hidden" }}>
        <div style={{ width: `${bal / 10}%`, height: "100%", background: C.red }} />
      </div>
      <Pop d={95}><T s={56}>Buat balik ke $1.000,<br />harus profit</T></Pop>
      <Pop d={170}><T s={220} c={C.goldBright}>100%</T></Pop>
    </Stage>
  );
};
const Rule = () => {
  const f = useCurrentFrame();
  const type = (s: string, a: number, b: number) => s.slice(0, Math.floor(lin(f, a, b, 0, s.length)));
  return (
    <Stage>
      <T s={60} c={C.muted}>BESOKNYA…</T>
      <Pop d={70}>
        <div style={{ width: 760, height: 700, boxSizing: "border-box", padding: 60, borderRadius: 24, background: "#F4EFDF", transform: "rotate(-2deg)", fontFamily: BF, fontWeight: 800, color: "#1B1B1B", fontSize: 76, lineHeight: 1.5 }}>
          <div style={{ fontSize: 44, color: "#8A6D1D" }}>ATURAN GUE 📝</div>
          <div>{type("Sekali salah,", 185, 215)}</div>
          <div>{type("maksimal rugi", 225, 255)}</div>
          <div style={{ fontSize: 180, color: "#B3261E" }}>{type("$10", 225 + 25, 275)}</div>
        </div>
      </Pop>
      <T s={40} c={C.muted}>{f >= 280 ? "= 1% dari $1.000 awal" : " "}</T>
    </Stage>
  );
};
const SmallLot = () => (
  <Stage>
    <Box><T s={54}>Jarak SL sama: $5</T></Box>
    <T s={60} c={C.muted}>LOTNYA CUMA</T>
    <Pop d={94}><T s={260} c={C.green}>0,02</T></Pop>
    <Pop d={115}><Box c={C.green}><T s={60}>Rugi maks. $10</T></Box></Pop>
  </Stage>
);
const Sleep = () => {
  const f = useCurrentFrame();
  return (
    <Stage>
      {["💤", "💤", "💤"].map((z, i) => <div key={i} style={{ fontSize: 60 + i * 20, opacity: (Math.sin(f / 14 - i) + 1) / 2, marginLeft: i * 120 - 60, marginBottom: -30 }}>{z}</div>).reverse()}
      <T s={200}>🌙</T>
      <Pop d={0}><T s={80} c={C.goldBright}>Bisa tidur.</T></Pop>
      <Pop d={127}><Box c={C.red}><T s={56}>Posisinya: <span style={{ color: C.red }}>LOSS −$10</span></T></Box></Pop>
    </Stage>
  );
};
const Comment = () => (
  <Stage>
    <T s={180}>💬</T>
    <Box c={C.goldBright}><T s={72} c={C.goldBright}>Pernah di posisi Raka?</T></Box>
    <Pop d={72}><T s={60}>Ceritain di komentar 👇</T></Pop>
    <Img src={staticFile("logo.png")} style={{ width: 220, height: 170, objectFit: "contain" }} />
  </Stage>
);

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

const Frame = () => {
  const f = useCurrentFrame();
  const { durationInFrames: D } = useVideoConfig();
  const bad = f >= 357 && f < 1123;
  const col = bad ? C.red : f >= 1123 ? C.green : C.gold;
  return (
    <AbsoluteFill style={{ backgroundColor: C.bg }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${col}26, transparent 68%)` }} />
      <AbsoluteFill style={{ backgroundImage: `linear-gradient(${C.gold}0D 1px,transparent 1px),linear-gradient(90deg,${C.gold}0D 1px,transparent 1px)`, backgroundSize: "96px 96px", backgroundPosition: `${-f * 2}px 0` }} />
      <div style={{ position: "absolute", top: 0, left: 0, height: 8, width: `${(f / D) * 100}%`, background: C.gold }} />
      <div style={{ position: "absolute", top: 112, left: 84, right: 150, height: 80, borderRadius: 18, border: `1.5px solid ${col}88`, background: "rgba(11,13,18,0.92)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", fontFamily: HF, fontWeight: 800, fontSize: 28 }}>
        <span style={{ color: C.text }}>XAUUSD</span><span style={{ color: col }}>CERITA RAKA</span>
      </div>
      <div style={{ position: "absolute", bottom: 300, left: 84, right: 150, textAlign: "center", fontFamily: BF, fontSize: 26, color: C.muted }}>Cerita ilustrasi • Trading berisiko tinggi</div>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [
  [0, 231, Deposit], [231, 357, BigLot], [357, 625, Loss], [625, 829, Revenge], [829, 1123, Half],
  [1123, 1433, Rule], [1433, 1682, SmallLot], [1682, 1893, Sleep], [1893, 2040, Comment],
];
const SFX: [number, string][] = [[231, "whoosh"], [441, "thud"], [625, "whoosh"], [740, "thud"], [999, "thud"], [1193, "pop"], [1433, "whoosh"], [1527, "chime"], [1682, "whoosh"], [1893, "chime"]];

export const AetherEngineVideo: React.FC = () => (
  <AbsoluteFill>
    <Frame />
    <Audio src={staticFile("vo.mp3")} />
    {SCENES.map(([a, b, S]) => <Sequence key={a} from={a} durationInFrames={b - a}><S /></Sequence>)}
    {SFX.map(([at, n]) => <Sequence key={at} from={at} durationInFrames={30}><Audio src={staticFile(`sfx/${n}.mp3`)} volume={0.45} /></Sequence>)}
    <Caption />
  </AbsoluteFill>
);
