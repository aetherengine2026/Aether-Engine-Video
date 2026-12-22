import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import {
  HudBar,
  KineticBg,
  SyncCaption,
  V_AetherIntro,
  V_Bahaya,
  V_BlueRed,
  V_CandleWhip,
  V_CtaBio,
  V_Disclaimer,
  V_FocusOne,
  V_GampangStamp,
  V_HardSL,
  V_IBShout,
  V_Intro,
  V_KomisiTebal,
  V_LotGede,
  V_NewsGrid,
  V_NotRamean,
  V_Overtrade,
  V_Realist,
  V_RebateFlow,
  V_RuleControl,
  V_SlippageMeter,
  V_SpreadWiden,
  V_WarningExtrem,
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
    <KineticBg />
    <Audio src={staticFile("vo.mp3")} volume={1} />

    {/* 21 Cut Ilustrasi = persis 21 cue subtitles.srt (1900 frames @ 30fps) */}
    <Sequence from={0} durationInFrames={56}><V_Intro /></Sequence>
    <Sequence from={56} durationInFrames={85}><V_IBShout /></Sequence>
    <Sequence from={141} durationInFrames={147}><V_NewsGrid /></Sequence>
    <Sequence from={288} durationInFrames={42}><V_GampangStamp /></Sequence>
    <Sequence from={330} durationInFrames={85}><V_SpreadWiden /></Sequence>
    <Sequence from={415} durationInFrames={70}><V_SlippageMeter /></Sequence>
    <Sequence from={485} durationInFrames={84}><V_CandleWhip /></Sequence>
    <Sequence from={569} durationInFrames={79}><V_LotGede /></Sequence>
    <Sequence from={648} durationInFrames={84}><V_Bahaya /></Sequence>
    <Sequence from={732} durationInFrames={95}><V_BlueRed /></Sequence>
    <Sequence from={827} durationInFrames={141}><V_RebateFlow /></Sequence>
    <Sequence from={968} durationInFrames={58}><V_Overtrade /></Sequence>
    <Sequence from={1026} durationInFrames={81}><V_KomisiTebal /></Sequence>
    <Sequence from={1107} durationInFrames={149}><V_WarningExtrem /></Sequence>
    <Sequence from={1256} durationInFrames={82}><V_NotRamean /></Sequence>
    <Sequence from={1338} durationInFrames={112}><V_RuleControl /></Sequence>
    <Sequence from={1450} durationInFrames={113}><V_AetherIntro /></Sequence>
    <Sequence from={1563} durationInFrames={62}><V_FocusOne /></Sequence>
    <Sequence from={1625} durationInFrames={123}><V_HardSL /></Sequence>
    <Sequence from={1748} durationInFrames={49}><V_Disclaimer /></Sequence>
    <Sequence from={1797} durationInFrames={59}><V_Realist /></Sequence>
    <Sequence from={1856} durationInFrames={44}><V_CtaBio /></Sequence>

    <Sfx at={56} file="whoosh" vol={0.45} />
    <Sfx at={141} file="pop" vol={0.4} />
    <Sfx at={288} file="thud" vol={0.6} />
    <Sfx at={330} file="whoosh" vol={0.45} />
    <Sfx at={415} file="pop" vol={0.45} />
    <Sfx at={485} file="thud" vol={0.58} />
    <Sfx at={648} file="thud" vol={0.62} />
    <Sfx at={732} file="whoosh" vol={0.45} />
    <Sfx at={827} file="chime" vol={0.45} />
    <Sfx at={968} file="whoosh" vol={0.45} />
    <Sfx at={1026} file="chime" vol={0.45} />
    <Sfx at={1107} file="thud" vol={0.55} />
    <Sfx at={1256} file="whoosh" vol={0.45} />
    <Sfx at={1338} file="pop" vol={0.42} />
    <Sfx at={1450} file="chime" vol={0.48} />
    <Sfx at={1625} file="pop" vol={0.42} />
    <Sfx at={1748} file="thud" vol={0.58} />
    <Sfx at={1797} file="pop" vol={0.42} />
    <Sfx at={1856} file="chime" vol={0.52} />

    <HudBar />
    <SyncCaption />
  </AbsoluteFill>
);
