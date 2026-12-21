import React, { useEffect, useMemo, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  continueRender,
  delayRender,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Bg, BF, C, HF, S1, S2, S3, S4, S5, S6, TopHud, ab, ei, fx, ts } from "./scenesA";
import { parseSrt, SrtCue } from "./srt";

const Sfx: React.FC<{ at: number; file: "pop" | "chime" | "whoosh" | "thud"; vol?: number }> = ({
  at,
  file,
  vol = 0.55,
}) => (
  <Sequence from={at} durationInFrames={35}>
    <Audio src={staticFile(`sfx/${file}.mp3`)} volume={vol} />
  </Sequence>
);

const FALLBACK_CUES: SrtCue[] = [
  { startFrame: 0, endFrame: 225, text: "Kenapa IB hobi teriak gas news NFP, CPI, PPI, FOMC?" },
  { startFrame: 225, endFrame: 525, text: "Spread melebar, slippage gila, candle naik-turun." },
  { startFrame: 525, endFrame: 765, text: "Lot gede pas news = bahaya buat trader." },
  { startFrame: 765, endFrame: 1110, text: "Buat IB? Biru atau merah, rebate tetap jalan." },
  { startFrame: 1110, endFrame: 1410, text: "Semakin sering overtrade, semakin tebal komisi." },
  { startFrame: 1410, endFrame: 1855, text: "Jaga aturan, hard SL, cek detail di link bio." },
];

export const AetherEngineVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const [cues, setCues] = useState<SrtCue[]>(FALLBACK_CUES);
  const [handle] = useState(() => delayRender("Load auto-SRT"));

  useEffect(() => {
    let active = true;
    fetch(staticFile("subtitles.srt"))
      .then((r) => (r.ok ? r.text() : ""))
      .then((txt) => {
        if (!active) return;
        const parsed = parseSrt(txt, fps);
        if (parsed.length > 0) setCues(parsed);
        continueRender(handle);
      })
      .catch(() => {
        if (active) continueRender(handle);
      });
    return () => {
      active = false;
    };
  }, [fps, handle]);

  const timeline = useMemo(() => {
    const findCue = (re: RegExp, fallbackIdx: number) => {
      const idx = cues.findIndex((c) => re.test(c.text.toLowerCase()));
      if (idx >= 0) return cues[idx].startFrame;
      return cues[Math.min(fallbackIdx, cues.length - 1)]?.startFrame ?? 0;
    };

    const f1 = 0;
    const f2 = Math.max(120, findCue(/spread|slippage|candle|rilis/, 1));
    const f3 = Math.max(f2 + 120, findCue(/rebate|ib|biru|merah|komisi/, 3));
    const f4 = Math.max(f3 + 120, findCue(/overtrade|semakin sering|volatilitas/, 4));
    const f5 = Math.max(f4 + 100, findCue(/aturan|risiko|resiko|hard stop/, 5));
    const f6 = Math.max(f5 + 90, findCue(/aether|link di bio|berisiko tinggi/, cues.length - 1));

    const bounds = [f1, f2, f3, f4, f5, f6, durationInFrames]
      .map((v) => Math.min(durationInFrames, Math.max(0, v)))
      .sort((a, b) => a - b);

    return {
      f1: bounds[0],
      f2: bounds[1],
      f3: bounds[2],
      f4: bounds[3],
      f5: bounds[4],
      f6: bounds[5],
    };
  }, [cues, durationInFrames]);

  const activeCue = cues.find((c) => frame >= c.startFrame && frame <= c.endFrame + 4);
  const subPop = activeCue
    ? spring({ frame: Math.max(0, frame - activeCue.startFrame), fps, config: { damping: 18, stiffness: 320 } })
    : 0;
  const subOut = activeCue
    ? ei(frame, activeCue.endFrame - 4, activeCue.endFrame + 4, 1, 0)
    : 0;

  const sfxBeats = useMemo(() => {
    const beats: { at: number; file: "pop" | "chime" | "whoosh" | "thud"; vol: number }[] = [];
    [timeline.f2, timeline.f3, timeline.f4, timeline.f5, timeline.f6].forEach((at, i) => {
      if (at > 0 && at < durationInFrames - 10) {
        beats.push({ at, file: "whoosh", vol: 0.5 });
        if (i === 0 || i === 2) beats.push({ at: at + 24, file: "thud", vol: 0.62 });
        if (i === 1) beats.push({ at: at + 16, file: "chime", vol: 0.45 });
        if (i === 3) beats.push({ at: at + 16, file: "pop", vol: 0.45 });
      }
    });
    cues.slice(0, 4).forEach((c, i) => {
      if (i > 0 && c.startFrame < timeline.f2 - 12) {
        beats.push({ at: c.startFrame, file: "pop", vol: 0.42 });
      }
    });
    return beats;
  }, [cues, timeline, durationInFrames]);

  const d1 = Math.max(1, timeline.f2 - timeline.f1);
  const d2 = Math.max(1, timeline.f3 - timeline.f2);
  const d3 = Math.max(1, timeline.f4 - timeline.f3);
  const d4 = Math.max(1, timeline.f5 - timeline.f4);
  const d5 = Math.max(1, timeline.f6 - timeline.f5);
  const d6 = Math.max(1, durationInFrames - timeline.f6);

  return (
    <AbsoluteFill>
      <Bg />
      <Audio src={staticFile("vo.mp3")} volume={1} />

      <Sequence from={timeline.f1} durationInFrames={d1}><S1 /></Sequence>
      <Sequence from={timeline.f2} durationInFrames={d2}><S2 /></Sequence>
      <Sequence from={timeline.f3} durationInFrames={d3}><S3 /></Sequence>
      <Sequence from={timeline.f4} durationInFrames={d4}><S4 /></Sequence>
      <Sequence from={timeline.f5} durationInFrames={d5}><S5 /></Sequence>
      <Sequence from={timeline.f6} durationInFrames={d6}><S6 /></Sequence>

      {sfxBeats.map((b, i) => (
        <Sfx key={`${b.file}-${b.at}-${i}`} at={b.at} file={b.file} vol={b.vol} />
      ))}

      <TopHud />

      {activeCue && (
        <div
          style={ab({
            bottom: 220,
            left: 84,
            right: 150,
            ...fx("row", 0, { justifyContent: "center" }),
            opacity: subPop * subOut,
            transform: `translateY(${(1 - subPop) * 16}px)`,
          })}
        >
          <div
            style={{
              padding: "14px 26px",
              borderRadius: 20,
              backgroundColor: "rgba(11,12,16,0.92)",
              border: "1.5px solid rgba(212,175,55,0.34)",
              ...ts(HF, 30, 700, C.tx, { textAlign: "center", lineHeight: 1.22, fontFamily: `${HF}, ${BF}` }),
            }}
          >
            {activeCue.text}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
