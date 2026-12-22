import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { HudBar, KineticBg, SyncCaption } from "./scenesA";
import * as V from "./scenesB";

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

    <Sequence from={0} durationInFrames={100}><V.Hook /></Sequence>
    <Sequence from={100} durationInFrames={230}><V.News /></Sequence>
    <Sequence from={330} durationInFrames={85}><V.Spread /></Sequence>
    <Sequence from={415} durationInFrames={65}><V.Slippage /></Sequence>
    <Sequence from={480} durationInFrames={89}><V.Candles /></Sequence>
    <Sequence from={569} durationInFrames={163}><V.Lot /></Sequence>
    <Sequence from={732} durationInFrames={236}><V.Rebate /></Sequence>
    <Sequence from={968} durationInFrames={139}><V.Overtrade /></Sequence>
    <Sequence from={1107} durationInFrames={149}><V.Warning /></Sequence>
    <Sequence from={1256} durationInFrames={194}><V.Checklist title="BUKAN IKUT RAMEAN" items={[["Jaga aturan", 82], ["Risiko terkontrol", 115]]} /></Sequence>
    <Sequence from={1450} durationInFrames={113}><V.Brand /></Sequence>
    <Sequence from={1563} durationInFrames={185}><V.Checklist title="FOKUSNYA SATU" items={[["Aturan jelas", 4], ["Hard stop loss", 62], ["Disiplin tanpa emosi", 100]]} chart /></Sequence>
    <Sequence from={1748} durationInFrames={108}><V.Risk /></Sequence>
    <Sequence from={1856} durationInFrames={44}><V.Cta /></Sequence>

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
