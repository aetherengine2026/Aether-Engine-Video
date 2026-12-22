import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, HF, BF } from "./scenesA";
import { Board, Bubble, Head, Money, Raka, Room, lin } from "./Raka";

// frame lokal tiap scene
const Deposit = () => {
  const f = useCurrentFrame();
  return (
    <Room>
      {f > 90 && <Board up from={90} />}
      <Raka mood={f < 170 ? "happy" : "smug"} />
      <Bubble d={10} text="Deposit $1.000 ✓" c={C.goldBright} />
    </Room>
  );
};
const BigLot = () => {
  const f = useCurrentFrame();
  return (
    <Room tint={C.amber}>
      <Board up />
      <Raka mood="smug" tap />
      <Bubble d={0} text={`LOT ${lin(f, 0, 30, 0.01, 0.5).toFixed(2)}`} c={C.amber} />
      {f >= 57 && <Bubble d={57} text="Sekali ini aja…" y={1150} />}
    </Room>
  );
};
const Loss = () => {
  const f = useCurrentFrame();
  return (
    <Room tint={C.red}>
      <Board up={false} dur={80} />
      <Raka mood={f < 40 ? "smug" : f < 156 ? "shock" : "sad"} />
      <Money from={84} />
      <Bubble d={84} text="−$250" c={C.red} />
    </Room>
  );
};
const Revenge = () => {
  const f = useCurrentFrame();
  return (
    <Room tint={C.red}>
      <Board up={false} from={55} dur={60} />
      <Raka mood={f < 115 ? "angry" : "shock"} tap={f < 115} />
      <Money from={115} />
      <Bubble d={38} text="Masuk lagi!" c={C.amber} />
      {f >= 115 && <Bubble d={115} text="KENA LAGI" c={C.red} />}
    </Room>
  );
};
const Half = () => {
  const f = useCurrentFrame();
  const h = lin(f, 10, 60, 300, 150);
  return (
    <Room tint={C.red}>
      <Board up={false} dur={1} />
      <Raka mood="sad" phone={false} />
      <g transform="translate(80 0)">
        <rect x="0" y="590" width="110" height="300" rx="16" fill="none" stroke="#C9CCD6" strokeWidth="7" />
        <rect x="8" y={890 - h} width="94" height={h - 8} rx="10" fill={C.gold} />
      </g>
      <Bubble d={20} text={`Saldo $${Math.round(h / 0.3)}`} c={C.red} />
      {f >= 170 && <Bubble d={170} text="Harus profit 100%" c={C.goldBright} y={1150} />}
    </Room>
  );
};
const Rule = () => {
  const f = useCurrentFrame();
  const w = (a: number) => lin(f, a, a + 30, 0, 1);
  const writing = f > 185 && f < 280;
  return (
    <Room day tint={C.green}>
      <Raka mood={f < 185 ? "calm" : "happy"} phone={false} />
      {f >= 80 && (
        <g>
          <rect x="223" y="700" width="400" height="230" rx="12" fill="#F4EFDF" />
          {[750, 800].map((y, i) => <path key={y} d={`M263 ${y} q30 -18 60 0 t60 0 t60 0 t60 0 t60 0`} stroke="#333" strokeWidth="7" fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - w(185 + i * 35)} />)}
          {f >= 250 && <text x="423" y="895" textAnchor="middle" fill="#B3261E" fontSize="84" fontWeight="800" fontFamily={HF}>MAX $10</text>}
          {writing && <g transform={`translate(${290 + ((f * 7) % 260)} ${f < 220 ? 750 : 800}) rotate(35)`}><rect x="-8" y="-130" width="18" height="120" fill={C.gold} /><circle cy="-60" r="34" fill="#E8B08A" /></g>}
        </g>
      )}
      <Bubble d={0} text="Besoknya…" />
    </Room>
  );
};
const SmallLot = () => {
  const f = useCurrentFrame();
  return (
    <Room day tint={C.green}>
      <Board up={false} dur={60} />
      <Raka mood={f < 94 ? "calm" : "happy"} tap={f > 70 && f < 100} />
      <Bubble d={94} text="LOT 0,02" c={C.green} />
      {f >= 115 && <Bubble d={115} text="Rugi maks. $10" y={1150} />}
    </Room>
  );
};
const Sleep = () => {
  const f = useCurrentFrame();
  const br = Math.sin(f / 16) * 8;
  return (
    <Room tint="#60A5FA">
      <rect x="90" y="600" width="70" height="300" rx="20" fill="#5B3E2B" />
      <rect x="140" y="660" width="300" height="140" rx="65" fill="#E9ECF5" />
      <g transform="rotate(-14 300 640)"><Head mood="sleep" x={300} y={640} /></g>
      <path d={`M350 ${750 - br} Q600 ${660 - br} 790 760 L790 900 L160 900 L160 790 Q260 760 350 ${750 - br}`} fill="#3B5BA9" />
      {[0, 1, 2].map((i) => { const t = (f + i * 20) % 60; return <text key={i} x={400 + t * 2} y={540 - t * 3} fontSize={40 + t} fill="#fff" opacity={1 - t / 60} fontFamily={HF} fontWeight="800">Z</text>; })}
      {f >= 127 && <Bubble d={127} text="Posisi: LOSS −$10" c={C.red} />}
    </Room>
  );
};
const Comment = () => {
  const f = useCurrentFrame();
  return (
    <Room day tint={C.gold}>
      <Raka mood="happy" phone={false} />
      <path d={`M640 800 Q740 720 ${720 + Math.sin(f / 5) * 40} 560`} stroke="#3B5BA9" strokeWidth="66" fill="none" strokeLinecap="round" />
      <circle cx={720 + Math.sin(f / 5) * 40} cy="545" r="40" fill="#E8B08A" />
      <Bubble d={0} text="Pernah kayak gue?" c={C.goldBright} />
      {f >= 72 && <Bubble d={72} text="Ceritain di komentar 👇" y={1150} />}
    </Room>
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
        <span style={{ display: "flex", alignItems: "center", gap: 12, color: C.goldBright }}>
          <span style={{ width: 62, height: 58, overflow: "hidden", display: "block" }}>
            <Img src={staticFile("logo.png")} style={{ width: 62, height: 76, objectFit: "cover", objectPosition: "top" }} />
          </span>
          AETHER ENGINE
        </span><span style={{ color: col }}>CERITA RAKA</span>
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
