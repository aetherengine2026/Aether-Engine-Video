import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Bg, S1, S2, S3, S4, Subs, TopHud } from "./scenesA";

const Sfx: React.FC<{ at: number; file: "pop" | "chime" | "whoosh" | "thud"; vol?: number }> = ({
  at,
  file,
  vol = 0.55,
}) => (
  <Sequence from={at} durationInFrames={35}>
    <Audio src={staticFile(`sfx/${file}.mp3`)} volume={vol} />
  </Sequence>
);

export const AetherEngineVideo: React.FC = () => (
  <AbsoluteFill>
    <Bg />
    <Audio src={staticFile("vo.mp3")} volume={1} />

    {/* Total: 195 + 315 + 540 + 810 = 1860 frames (62s @ 30fps) */}
    <Sequence from={0} durationInFrames={195}><S1 /></Sequence>
    <Sequence from={195} durationInFrames={315}><S2 /></Sequence>
    <Sequence from={510} durationInFrames={540}><S3 /></Sequence>
    <Sequence from={1050} durationInFrames={810}><S4 /></Sequence>

    {/* SFX otomatis hasil render.yml */}
    <Sfx at={30} file="pop" vol={0.45} />
    <Sfx at={48} file="pop" vol={0.45} />
    <Sfx at={66} file="pop" vol={0.45} />
    <Sfx at={84} file="pop" vol={0.45} />
    <Sfx at={195} file="whoosh" vol={0.5} />
    <Sfx at={275} file="thud" vol={0.65} />
    <Sfx at={510} file="whoosh" vol={0.5} />
    <Sfx at={548} file="chime" vol={0.45} />
    <Sfx at={1050} file="whoosh" vol={0.5} />

    <TopHud />
    <Subs />
  </AbsoluteFill>
);
