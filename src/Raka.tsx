import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, CL, HF } from "./scenesA";

export const lin = (f: number, a: number, b: number, x = 0, y = 1) => interpolate(f, [a, b], [x, y], CL);
export type Mood = "happy" | "smug" | "shock" | "angry" | "sad" | "calm" | "sleep";
const SKIN = "#E8B08A", HAIR = "#1F1A22", HOOD = "#3B5BA9", INK = "#241C1C";

export const Head: React.FC<{ mood: Mood; x: number; y: number; s?: number }> = ({ mood, x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const blink = f % 75 < 4 || mood === "sleep" || mood === "calm";
  const brow = mood === "angry" ? 16 : mood === "sad" ? -14 : mood === "smug" ? 8 : 0;
  const mouth: Record<Mood, React.ReactNode> = {
    happy: <path d="M-38 42 Q0 88 38 42 Z" fill={INK} />,
    smug: <path d="M-30 58 Q8 72 40 40" />,
    shock: <ellipse cx="0" cy="60" rx="20" ry={26 + Math.sin(f / 3) * 3} fill={INK} />,
    angry: <path d="M-36 66 Q0 36 36 66" />,
    sad: <path d="M-28 64 Q0 46 28 64" />,
    calm: <path d="M-24 52 Q0 66 24 52" />,
    sleep: <ellipse cx="6" cy="56" rx="9" ry={7 + Math.sin(f / 15) * 3} fill={INK} />,
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="-108" cy="12" r="22" fill={SKIN} /><circle cx="108" cy="12" r="22" fill={SKIN} />
      <ellipse rx="110" ry="118" fill={mood === "angry" ? "#E5906F" : SKIN} />
      <path d="M-114 -12 Q-128 -150 6 -142 Q138 -146 114 -8 Q92 -76 40 -82 Q-30 -40 -114 -12 Z" fill={HAIR} />
      <g stroke={INK} strokeWidth="9" strokeLinecap="round" fill="none">
        <path d={`M-64 ${-34 - brow} L-20 ${-34 + brow}`} /><path d={`M20 ${-34 + brow} L64 ${-34 - brow}`} />
        {blink ? <><path d="M-56 0 Q-42 10 -28 0" /><path d="M28 0 Q42 10 56 0" /></> : null}
        {mouth[mood]}
      </g>
      {!blink && [-42, 42].map((e) => <circle key={e} cx={e} cy="2" r={mood === "shock" ? 17 : 12} fill={INK} />)}
      {(mood === "shock" || mood === "sad") && <path d="M92 -50 q22 34 0 46 q-22 -12 0 -46" fill="#8FD0FF" transform={`translate(0 ${(f % 30) * 1.5})`} />}
    </g>
  );
};

// Raka duduk di meja, pegang HP
export const Raka: React.FC<{ mood: Mood; phone?: boolean; tap?: boolean }> = ({ mood, phone = true, tap }) => {
  const f = useCurrentFrame();
  const br = Math.sin(f / 14) * 4;
  const t = tap ? Math.abs(Math.sin(f / 4)) * 30 : 0;
  const shake = mood === "angry" ? Math.sin(f * 2.4) * 5 : 0;
  return (
    <g transform={`translate(${shake} 0)`}>
      <path d={`M190 900 Q200 ${640 + br} 423 ${630 + br} Q646 ${640 + br} 656 900 Z`} fill={HOOD} />
      <rect x="393" y={570 + br} width="60" height="80" fill={SKIN} />
      <Head mood={mood} x={423} y={490 + br} s={1.15} />
      {phone && (
        <g>
          <path d={`M235 800 Q290 900 ${370} ${830 - t}`} stroke={HOOD} strokeWidth="70" fill="none" strokeLinecap="round" />
          <path d="M611 800 Q556 900 486 830" stroke={HOOD} strokeWidth="70" fill="none" strokeLinecap="round" />
          <rect x="356" y="720" width="134" height="190" rx="18" fill="#10131B" stroke="#C9CCD6" strokeWidth="6" />
          <circle cx="423" cy="815" r="18" fill={C.gold} />
          <circle cx="372" cy={830 - t} r="34" fill={SKIN} /><circle cx="476" cy="830" r="34" fill={SKIN} />
        </g>
      )}
    </g>
  );
};

export const Room: React.FC<{ day?: boolean; tint?: string; children: React.ReactNode }> = ({ day, tint = C.gold, children }) => {
  const f = useCurrentFrame();
  return (
    <svg viewBox="0 0 846 1100" width="846" height="1100" style={{ position: "absolute", top: 220, left: 84, overflow: "visible" }}>
      <rect x="20" y="30" width="806" height="900" rx="40" fill={day ? "#2B3A55" : "#121727"} />
      <circle cx="423" cy="560" r="360" fill={tint} opacity="0.12" />
      <g>
        <rect x="70" y="80" width="230" height="230" rx="16" fill={day ? "#8FC7F2" : "#070A18"} stroke="#4A5270" strokeWidth="12" />
        <circle cx="200" cy={day ? lin(f, 0, 60, 290, 160) : 160} r="44" fill={day ? "#FFD45C" : "#E9E6D0"} />
        {!day && [[105, 120], [130, 250], [260, 270], [255, 110]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3 + Math.sin(f / 8 + i) * 2} fill="#fff" />)}
      </g>
      {children}
      <rect x="20" y="900" width="806" height="46" rx="12" fill="#6B4A32" />
    </svg>
  );
};

// papan chart di dinding
export const Board: React.FC<{ up: boolean; from?: number; dur?: number }> = ({ up, from = 0, dur = 80 }) => {
  const f = useCurrentFrame();
  const n = Math.floor(lin(f, from, from + dur, 1, 9));
  return (
    <g transform="translate(470 80)">
      <rect width="330" height="230" rx="16" fill="#0B0E16" stroke={up ? C.green : C.red} strokeWidth="6" />
      {Array.from({ length: n }).map((_, i) => {
        const y = up ? 165 - i * 17 : 30 + i * 17;
        return <g key={i} fill={up ? C.green : C.red}><rect x={24 + i * 33} y={y - 12} width="4" height="62" /><rect x={16 + i * 33} y={y} width="20" height="38" rx="3" /></g>;
      })}
    </g>
  );
};

export const Bubble: React.FC<{ d: number; text: string; c?: string; y?: number }> = ({ d, text, c = C.text, y = 1020 }) => {
  const f = useCurrentFrame();
  if (f < d) return null;
  const s = lin(f, d, d + 6, 0.5, 1);
  return (
    <g transform={`translate(423 ${y}) scale(${s})`}>
      <rect x="-320" y="-58" width="640" height="116" rx="50" fill="#0B0E16" stroke={c} strokeWidth="5" />
      <text textAnchor="middle" y="19" fill={c} fontFamily={HF} fontWeight="800" fontSize="54">{text}</text>
    </g>
  );
};

export const Money: React.FC<{ from: number }> = ({ from }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: 10 }).map((_, i) => {
        const t = f - from - i * 3;
        if (t < 0 || t > 40) return null;
        const x = 423 + (i % 2 ? 1 : -1) * (60 + t * (5 + (i % 3) * 2));
        return (
          <g key={i} transform={`translate(${x} ${780 - t * 13}) rotate(${t * 9 + i * 30})`} opacity={1 - t / 40}>
            <rect x="-45" y="-25" width="90" height="50" rx="8" fill="#3FAE6E" />
            <text textAnchor="middle" y="13" fill="#fff" fontSize="36" fontFamily={HF} fontWeight="800">$</text>
          </g>
        );
      })}
    </g>
  );
};
