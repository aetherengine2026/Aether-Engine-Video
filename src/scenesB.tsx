import React from "react";
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, CL, HF, BF } from "./scenesA";

const useP = (d = 0) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - d, fps, config: { damping: 12, stiffness: 180, mass: 0.7 } });
};
const lin = (f: number, a: number, b: number, x = 0, y = 1) => interpolate(f, [a, b], [x, y], CL);

const Pop: React.FC<{ d?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ d = 0, children, style }) => {
  const p = useP(d);
  return <div style={{ opacity: Math.min(1, p * 2), transform: `scale(${0.6 + 0.4 * p})`, ...style }}>{children}</div>;
};
const Big: React.FC<{ s?: number; c?: string; children: React.ReactNode }> = ({ s = 110, c = C.text, children }) => (
  <div style={{ fontFamily: HF, fontWeight: 800, fontSize: s, color: c, lineHeight: 1.05, textAlign: "center", textShadow: `0 0 40px ${c}55` }}>{children}</div>
);
const Small: React.FC<{ c?: string; children: React.ReactNode }> = ({ c = C.muted, children }) => (
  <div style={{ fontFamily: BF, fontWeight: 700, fontSize: 44, color: c, textAlign: "center" }}>{children}</div>
);
const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ top: 210, left: 80, width: 860, height: 1180, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, transform: `scale(${1 + f * 0.00035})` }}>
      {children}
    </AbsoluteFill>
  );
};
const Box: React.FC<{ c: string; children: React.ReactNode; w?: number }> = ({ c, children, w = 760 }) => (
  <div style={{ width: w, boxSizing: "border-box", padding: "26px 34px", borderRadius: 30, background: C.surface, border: `3px solid ${c}`, boxShadow: `0 0 50px ${c}33` }}>{children}</div>
);

export const Hook: React.FC = () => (
  <Stage>
    <Big s={150} c={C.goldBright}>JUJUR…</Big>
    <Pop d={24}><Big s={76}>kenapa banyak IB<br />hobi <span style={{ color: C.red }}>TERIAK?</span></Big></Pop>
    {["GAS NEWS!! 🚀", "ALL IN BANG! 🔥", "JANGAN KETINGGALAN!"].map((t, i) => (
      <Pop key={t} d={52 + i * 8} style={{ alignSelf: i % 2 ? "flex-end" : "flex-start" }}>
        <Box c={C.amber} w={620}><Small c={C.text}>{t}</Small></Box>
      </Pop>
    ))}
  </Stage>
);

// mulai frame 100
export const News: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage>
      <Big s={96} c={C.red}>"GAS NEWS!"</Big>
      {[["NFP", 41], ["CPI", 77], ["PPI", 111], ["FOMC", 145]].map(([n, d]) => (
        <Pop key={n} d={d as number}>
          <Box c={C.gold}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Big s={60}>{n}</Big><Small c={C.red}>● HIGH IMPACT</Small>
            </div>
          </Box>
        </Pop>
      ))}
      {f >= 188 && <Pop d={188} style={{ position: "absolute", top: 470, rotate: "-12deg" }}><Box c={C.red} w={700}><Big s={100} c={C.red}>GAMPANG?!</Big></Box></Pop>}
    </Stage>
  );
};

export const Spread: React.FC = () => {
  const f = useCurrentFrame();
  const g = lin(f, 8, 50, 14, 230);
  return (
    <Stage>
      <Big c={C.red}>SPREAD<br />MELEBAR</Big>
      <svg width="820" height="560">
        {[-1, 1].map((s) => (
          <g key={s}>
            <line x1="0" x2="820" y1={280 + s * g} y2={280 + s * g} stroke={s < 0 ? C.red : C.blue} strokeWidth="9" />
            <text x="10" y={280 + s * g - 18} fill={C.text} fontSize="46" fontFamily={BF}>{s < 0 ? "ASK" : "BID"}</text>
          </g>
        ))}
        <rect x="0" y={280 - g} width="820" height={g * 2} fill={C.red} opacity="0.14" />
        <text x="410" y="298" textAnchor="middle" fill={C.goldBright} fontSize="60" fontFamily={HF} fontWeight="800">{Math.round(g * 0.75)} PTS</text>
      </svg>
      <Small>Angka ilustrasi</Small>
    </Stage>
  );
};

export const Slippage: React.FC = () => (
  <Stage>
    <Big c={C.amber}>SLIPPAGE</Big>
    <Box c={C.green}><Small>Lu klik di harga</Small><Big s={90} c={C.green}>2650.00</Big></Box>
    <Pop d={14}><Big s={110} c={C.amber}>⬇</Big></Pop>
    <Pop d={24}><Box c={C.red}><Small>Kena di harga</Small><Big s={90} c={C.red}>2654.80</Big></Box></Pop>
    <Small>Contoh BUY, angka ilustrasi</Small>
  </Stage>
);

export const Candles: React.FC = () => {
  const f = useCurrentFrame();
  const sh = Math.sin(f * 3) * lin(f, 0, 89, 4, 12);
  return (
    <Stage>
      <Big s={90}>NAIK TURUN<br /><span style={{ color: C.red }}>HITUNGAN DETIK</span></Big>
      <svg width="840" height="700" style={{ transform: `translateX(${sh}px)` }}>
        {Array.from({ length: 12 }).map((_, i) => {
          if (f < i * 6) return null;
          const up = i % 2 === 0;
          const h = 60 + random(`h${i}`) * 90 + i * 18;
          const y = 350 - h / 2 + (random(`y${i}`) - 0.5) * 120;
          const c = up ? C.green : C.red;
          return (
            <g key={i} fill={c}>
              <rect x={i * 68 + 34} y={y - 60} width="6" height={h + 120} />
              <rect x={i * 68 + 14} y={y} width="46" height={h} rx="6" />
            </g>
          );
        })}
      </svg>
    </Stage>
  );
};

// mulai frame 569, "bahaya" di 79
export const Lot: React.FC = () => {
  const f = useCurrentFrame();
  const v = lin(f, 30, 75);
  return (
    <Stage>
      <Big s={90}>ASAL KLIK</Big>
      <div style={{ display: "flex", gap: 30 }}>
        {[["BUY", C.green], ["SELL", C.red]].map(([t, c], i) => (
          <div key={t} style={{ transform: `scale(${Math.floor(f / 6) % 2 === i ? 0.9 : 1})` }}><Box c={c} w={340}><Big s={70} c={c}>{t}</Big></Box></div>
        ))}
      </div>
      <Big s={160} c={C.goldBright}>{(0.01 + v * 9.99).toFixed(2)}</Big>
      <Small>LOT</Small>
      <div style={{ width: 760, height: 44, borderRadius: 22, background: "#222733", overflow: "hidden" }}>
        <div style={{ width: `${v * 100}%`, height: "100%", background: `linear-gradient(90deg,${C.green},${C.amber},${C.red})` }} />
      </div>
      {f >= 79 && <Pop d={79}><Big s={150} c={C.red}>BAHAYA!</Big></Pop>}
    </Stage>
  );
};

// mulai frame 732: merah di 47, rebate di 95
export const Rebate: React.FC = () => {
  const f = useCurrentFrame();
  const red = f >= 47;
  const col = red ? C.red : C.blue;
  return (
    <Stage>
      <Box c={col}><Small>AKUN KAMU</Small><Big s={90} c={col}>{red ? "− MERAH" : "+ BIRU"}</Big></Box>
      <div style={{ position: "relative", width: 760, height: 330 }}>
        {f >= 95 && Array.from({ length: 9 }).map((_, i) => {
          const t = (((f - 95) + i * 5) % 45) / 45;
          return <div key={i} style={{ position: "absolute", left: 340 + Math.sin(i * 2.1) * 180 * (1 - t), top: t * 270, width: 70, height: 70, borderRadius: 35, background: C.gold, color: C.bg, fontFamily: HF, fontWeight: 800, fontSize: 44, textAlign: "center", lineHeight: "70px" }}>$</div>;
        })}
      </div>
      <div style={{ opacity: f >= 95 ? 1 : 0 }}><Box c={C.gold}><Small>KANTONG IB</Small><Big s={90} c={C.goldBright}>REBATE JALAN</Big></Box></div>
      <Small>{f >= 95 ? "Biru atau merah, per lot tetap dihitung" : " "}</Small>
    </Stage>
  );
};

export const Overtrade: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.min(10, 1 + Math.floor(f / 9));
  return (
    <Stage>
      <Big s={80}>ENTRY KE-<span style={{ color: C.red }}>{n}</span></Big>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 16, height: 620 }}>
        {Array.from({ length: n }).map((_, i) => <div key={i} style={{ width: 66, height: (i + 1) * 60, borderRadius: 12, background: `linear-gradient(${C.goldBright},${C.goldDark})` }} />)}
      </div>
      <Big s={70} c={C.goldBright}>KOMISI MAKIN TEBAL</Big>
    </Stage>
  );
};

export const Warning: React.FC = () => {
  const f = useCurrentFrame();
  const d = Array.from({ length: 83 }, (_, i) => `${i ? "L" : "M"}${i * 10},${200 + Math.sin((i + f) * 1.7) * random(`w${i}`) * lin(f, 0, 100, 40, 190)}`).join(" ");
  return (
    <Stage>
      <Pop><Big s={220} c={C.amber}>⚠</Big></Pop>
      <Big c={C.amber}>HATI-HATI</Big>
      <svg width="820" height="400"><path d={d} fill="none" stroke={C.red} strokeWidth="6" /></svg>
      <Small c={C.text}>Ajakan entry saat volatilitas ekstrem</Small>
    </Stage>
  );
};

export const Checklist: React.FC<{ title: string; items: [string, number][]; chart?: boolean }> = ({ title, items, chart }) => {
  const f = useCurrentFrame();
  return (
    <Stage>
      <Big s={80} c={C.green}>{title}</Big>
      {!chart && f < 82 && (
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 18, width: 820 }}>
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} style={{ width: 118, fontSize: 80, textAlign: "center", opacity: f >= i * 2 ? 1 : 0, transform: `translate(${Math.sin(f * 0.9 + i) * 9}px, ${Math.cos(f * 0.7 + i * 2) * 9}px)` }}>
              {["😱", "🤑", "🔥", "📈"][i % 4]}
            </div>
          ))}
        </div>
      )}
      {items.map(([t, d]) => (
        <Pop key={t} d={d}><Box c={C.green}><Big s={50}>✓ {t}</Big></Box></Pop>
      ))}
      {chart && (
        <svg width="760" height="360">
          <line x1="0" x2="760" y1="270" y2="270" stroke={C.red} strokeWidth="6" strokeDasharray="18 12" />
          <text x="0" y="320" fill={C.red} fontSize="38" fontFamily={BF}>HARD STOP LOSS</text>
          <path d="M0 90 L110 140 L200 80 L330 190 L420 150 L560 270" fill="none" stroke={C.goldBright} strokeWidth="9" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - lin(f, 60, 115)} />
          {f >= 115 && <text x="760" y="320" textAnchor="end" fill={C.text} fontSize="40" fontFamily={HF}>POSISI DITUTUP</text>}
        </svg>
      )}
    </Stage>
  );
};

export const Brand: React.FC = () => (
  <Stage>
    <Pop><Img src={staticFile("logo.png")} style={{ width: 460, height: 360, objectFit: "contain" }} /></Pop>
    <Pop d={40}><Box c={C.gold}><Big s={48}>Nggak jual mimpi<br />profit instan</Big></Box></Pop>
  </Stage>
);

export const Risk: React.FC = () => (
  <Stage>
    <Box c={C.red}><Big s={96} c={C.red}>RISIKO TINGGI</Big><Small c={C.text}>Trading bisa bikin modal hilang</Small></Box>
    <Pop d={49}><Big s={66}>Lihat detailnya<br />secara realistis</Big></Pop>
  </Stage>
);

export const Cta: React.FC = () => (
  <Stage>
    <Img src={staticFile("logo.png")} style={{ width: 320, height: 250, objectFit: "contain" }} />
    <Pop><Box c={C.goldBright}><Big s={76} c={C.goldBright}>CEK LINK DI BIO</Big></Box></Pop>
  </Stage>
);
