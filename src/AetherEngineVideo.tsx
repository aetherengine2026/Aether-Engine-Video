import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Bg, S1, S2, S3, S4, S5, S6, S7, Subs, TopHud } from "./scenesA";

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

    {/* 7 segmen padat = 1860 frames (62s @ 30fps), tanpa jeda kosong */}
    <Sequence from={0} durationInFrames={240}><S1 /></Sequence>
    <Sequence from={240} durationInFrames={300}><S2 /></Sequence>
    <Sequence from={540} durationInFrames={195}><S3 /></Sequence>
    <Sequence from={735} durationInFrames={360}><S4 /></Sequence>
    <Sequence from={1095} durationInFrames={360}><S5 /></Sequence>
    <Sequence from={1455} durationInFrames={300}><S6 /></Sequence>
    <Sequence from={1755} durationInFrames={105}><S7 /></Sequence>

    {/* SFX dikunci ke beat VO */}
    <Sfx at={18} file="pop" vol={0.45} />
    <Sfx at={42} file="pop" vol={0.45} />
    <Sfx at={66} file="pop" vol={0.45} />
    <Sfx at={90} file="pop" vol={0.45} />
    <Sfx at={240} file="whoosh" vol={0.5} />
    <Sfx at={335} file="thud" vol={0.65} />
    <Sfx at={540} file="thud" vol={0.65} />
    <Sfx at={735} file="whoosh" vol={0.5} />
    <Sfx at={755} file="chime" vol={0.45} />
    <Sfx at={1095} file="whoosh" vol={0.5} />
    <Sfx at={1190} file="thud" vol={0.6} />
    <Sfx at={1455} file="whoosh" vol={0.5} />
    <Sfx at={1490} file="pop" vol={0.45} />
    <Sfx at={1525} file="pop" vol={0.45} />
    <Sfx at={1755} file="whoosh" vol={0.5} />

    <TopHud />
    <Subs />
  </AbsoluteFill>
);
