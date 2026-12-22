import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import {
  FeedBg,
  FeedCaption,
  FeedHud,
  SceneAetherFinal,
  SceneDiscipline,
  SceneNewsHook,
  SceneRebateTrap,
  SceneSpikeRisk,
} from "./scenesA";

const Sfx: React.FC<{ at: number; file: "pop" | "chime" | "whoosh" | "thud"; vol?: number }> = ({
  at,
  file,
  vol = 0.45,
}) => (
  <Sequence from={at} durationInFrames={30}>
    <Audio src={staticFile(`sfx/${file}.mp3`)} volume={vol} />
  </Sequence>
);

export const AetherEngineVideo: React.FC = () => (
  <AbsoluteFill>
    <FeedBg />
    <Audio src={staticFile("vo.mp3")} volume={1} />

    {/* 5 Card Seragam ala video_1 = 1900 frames @ 30fps */}
    <Sequence from={0} durationInFrames={330}><SceneNewsHook /></Sequence>
    <Sequence from={330} durationInFrames={402}><SceneSpikeRisk /></Sequence>
    <Sequence from={732} durationInFrames={375}><SceneRebateTrap /></Sequence>
    <Sequence from={1107} durationInFrames={343}><SceneDiscipline /></Sequence>
    <Sequence from={1450} durationInFrames={450}><SceneAetherFinal /></Sequence>

    <Sfx at={141} file="pop" vol={0.42} />
    <Sfx at={288} file="thud" vol={0.55} />
    <Sfx at={330} file="whoosh" vol={0.45} />
    <Sfx at={569} file="thud" vol={0.58} />
    <Sfx at={732} file="whoosh" vol={0.45} />
    <Sfx at={827} file="chime" vol={0.45} />
    <Sfx at={1107} file="whoosh" vol={0.45} />
    <Sfx at={1450} file="chime" vol={0.48} />
    <Sfx at={1748} file="thud" vol={0.52} />

    <FeedHud />
    <FeedCaption />
  </AbsoluteFill>
);
