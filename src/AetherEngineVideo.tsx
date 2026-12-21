import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Bg, S1, S2, S3, S4, S5, S6, Subs, TopHud } from "./scenesA";

const Sfx: React.FC<{ at: number; file: "pop" | "chime" | "whoosh" | "thud"; vol?: number }> = ({ at, file, vol = 0.55 }) => (
  <Sequence from={at} durationInFrames={35}>
    <Audio src={staticFile(`sfx/${file}.mp3`)} volume={vol} />
  </Sequence>
);

export const AetherEngineVideo: React.FC = () => (
  <AbsoluteFill>
    <Bg />
    <Audio src={staticFile("vo.mp3")} volume={1} />

    {/* Total: 210 + 300 + 350 + 350 + 350 + 300 = 1860 frames (62s @ 30fps) */}
    <Sequence from={0} durationInFrames={210}><S1 /></Sequence>
    <Sequence from={210} durationInFrames={300}><S2 /></Sequence>
    <Sequence from={510} durationInFrames={350}><S3 /></Sequence>
    <Sequence from={860} durationInFrames={350}><S4 /></Sequence>
    <Sequence from={1210} durationInFrames={350}><S5 /></Sequence>
    <Sequence from={1560} durationInFrames={300}><S6 /></Sequence>

    <Sfx at={24} file="pop" vol={0.45} />
    <Sfx at={40} file="pop" vol={0.45} />
    <Sfx at={56} file="pop" vol={0.45} />
    <Sfx at={72} file="pop" vol={0.45} />
    <Sfx at={210} file="whoosh" vol={0.5} />
    <Sfx at={285} file="thud" vol={0.65} />
    <Sfx at={510} file="whoosh" vol={0.5} />
    <Sfx at={530} file="chime" vol={0.45} />
    <Sfx at={860} file="whoosh" vol={0.5} />
    <Sfx at={950} file="thud" vol={0.6} />
    <Sfx at={1210} file="whoosh" vol={0.5} />
    <Sfx at={1238} file="pop" vol={0.45} />
    <Sfx at={1266} file="pop" vol={0.45} />
    <Sfx at={1560} file="whoosh" vol={0.5} />

    <TopHud />
    <Subs />
  </AbsoluteFill>
);
