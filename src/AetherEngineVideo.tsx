import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import {
  HudBar,
  KineticBg,
  S01_Jujur,
  S02_BanyakIB,
  S03_GasNews,
  S04_NFP,
  S05_CPI,
  S06_PPI,
  S07_FOMC,
  S08_Gampang,
  S09_Spread,
  S10_Slippage,
  S11_CandleWhip,
  S12_BuySell,
  S13_LotGede,
  S14_Bahaya,
  S15_AkunBiru,
  S16_AkunMerah,
  S17_RebateJalan,
  S18_KantongIB,
  S19_Overtrade,
  S20_KomisiTebal,
  S21_HatiHati,
  S22_Volatilitas,
  S23_BukanRamean,
  S24_Aturan,
  S25_Risiko,
  S26_Aether,
  S27_FokusSatu,
  S28_HardSL,
  S29_Disiplin,
  S30_Berisiko,
  S31_Realistis,
  S32_CtaBio,
  SyncCaption,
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

    {/* 32 Scene nyambung ke kata kunci VO = 1900 frames @ 30fps */}
    <Sequence from={0} durationInFrames={56}><S01_Jujur /></Sequence>
    <Sequence from={56} durationInFrames={44}><S02_BanyakIB /></Sequence>
    <Sequence from={100} durationInFrames={41}><S03_GasNews /></Sequence>
    <Sequence from={141} durationInFrames={36}><S04_NFP /></Sequence>
    <Sequence from={177} durationInFrames={34}><S05_CPI /></Sequence>
    <Sequence from={211} durationInFrames={34}><S06_PPI /></Sequence>
    <Sequence from={245} durationInFrames={43}><S07_FOMC /></Sequence>
    <Sequence from={288} durationInFrames={42}><S08_Gampang /></Sequence>
    <Sequence from={330} durationInFrames={85}><S09_Spread /></Sequence>
    <Sequence from={415} durationInFrames={65}><S10_Slippage /></Sequence>
    <Sequence from={480} durationInFrames={89}><S11_CandleWhip /></Sequence>
    <Sequence from={569} durationInFrames={40}><S12_BuySell /></Sequence>
    <Sequence from={609} durationInFrames={39}><S13_LotGede /></Sequence>
    <Sequence from={648} durationInFrames={84}><S14_Bahaya /></Sequence>
    <Sequence from={732} durationInFrames={47}><S15_AkunBiru /></Sequence>
    <Sequence from={779} durationInFrames={48}><S16_AkunMerah /></Sequence>
    <Sequence from={827} durationInFrames={68}><S17_RebateJalan /></Sequence>
    <Sequence from={895} durationInFrames={73}><S18_KantongIB /></Sequence>
    <Sequence from={968} durationInFrames={58}><S19_Overtrade /></Sequence>
    <Sequence from={1026} durationInFrames={81}><S20_KomisiTebal /></Sequence>
    <Sequence from={1107} durationInFrames={74}><S21_HatiHati /></Sequence>
    <Sequence from={1181} durationInFrames={75}><S22_Volatilitas /></Sequence>
    <Sequence from={1256} durationInFrames={82}><S23_BukanRamean /></Sequence>
    <Sequence from={1338} durationInFrames={56}><S24_Aturan /></Sequence>
    <Sequence from={1394} durationInFrames={56}><S25_Risiko /></Sequence>
    <Sequence from={1450} durationInFrames={113}><S26_Aether /></Sequence>
    <Sequence from={1563} durationInFrames={62}><S27_FokusSatu /></Sequence>
    <Sequence from={1625} durationInFrames={64}><S28_HardSL /></Sequence>
    <Sequence from={1689} durationInFrames={59}><S29_Disiplin /></Sequence>
    <Sequence from={1748} durationInFrames={49}><S30_Berisiko /></Sequence>
    <Sequence from={1797} durationInFrames={59}><S31_Realistis /></Sequence>
    <Sequence from={1856} durationInFrames={44}><S32_CtaBio /></Sequence>

    <Sfx at={100} file="whoosh" vol={0.42} />
    <Sfx at={141} file="pop" vol={0.38} />
    <Sfx at={288} file="thud" vol={0.58} />
    <Sfx at={330} file="whoosh" vol={0.45} />
    <Sfx at={480} file="thud" vol={0.55} />
    <Sfx at={609} file="pop" vol={0.42} />
    <Sfx at={648} file="thud" vol={0.60} />
    <Sfx at={732} file="whoosh" vol={0.45} />
    <Sfx at={827} file="chime" vol={0.45} />
    <Sfx at={968} file="whoosh" vol={0.45} />
    <Sfx at={1107} file="thud" vol={0.52} />
    <Sfx at={1256} file="whoosh" vol={0.45} />
    <Sfx at={1338} file="pop" vol={0.42} />
    <Sfx at={1450} file="chime" vol={0.48} />
    <Sfx at={1625} file="pop" vol={0.42} />
    <Sfx at={1748} file="thud" vol={0.56} />
    <Sfx at={1856} file="chime" vol={0.50} />

    <HudBar />
    <SyncCaption />
  </AbsoluteFill>
);
