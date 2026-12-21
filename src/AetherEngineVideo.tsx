import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import {
  HudBar,
  KineticBg,
  M1_NewsHook,
  M2_SpreadWhip,
  M3_HighLot,
  M4_RebateStream,
  M5_Overtrade,
  M6_RiskRadar,
  M7_AetherCore,
  M8_Cta,
  SyncCaption,
} from "./scenesA";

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
    <KineticBg />
    <Audio src={staticFile("vo.mp3")} volume={1} />

    {/* 8 Motion Scenes + buffer akhir agar kalimat terakhir tidak terpotong */}
    <Sequence from={0} durationInFrames={270}><M1_NewsHook /></Sequence>
    <Sequence from={270} durationInFrames={270}><M2_SpreadWhip /></Sequence>
    <Sequence from={540} durationInFrames={150}><M3_HighLot /></Sequence>
    <Sequence from={690} durationInFrames={270}><M4_RebateStream /></Sequence>
    <Sequence from={960} durationInFrames={180}><M5_Overtrade /></Sequence>
    <Sequence from={1140} durationInFrames={300}><M6_RiskRadar /></Sequence>
    <Sequence from={1440} durationInFrames={270}><M7_AetherCore /></Sequence>
    <Sequence from={1710} durationInFrames={195}><M8_Cta /></Sequence>

    {/* SFX sync ke perpindahan & beat */}
    <Sfx at={120} file="pop" vol={0.42} />
    <Sfx at={160} file="pop" vol={0.42} />
    <Sfx at={200} file="pop" vol={0.42} />
    <Sfx at={270} file="whoosh" vol={0.48} />
    <Sfx at={340} file="thud" vol={0.6} />
    <Sfx at={540} file="thud" vol={0.6} />
    <Sfx at={690} file="whoosh" vol={0.48} />
    <Sfx at={720} file="chime" vol={0.42} />
    <Sfx at={960} file="whoosh" vol={0.48} />
    <Sfx at={1020} file="thud" vol={0.58} />
    <Sfx at={1140} file="whoosh" vol={0.48} />
    <Sfx at={1440} file="whoosh" vol={0.48} />
    <Sfx at={1710} file="chime" vol={0.48} />

    <HudBar />
    <SyncCaption />
  </AbsoluteFill>
);
