import React from "react";
import { Composition } from "remotion";
import { AetherEngineVideo } from "./AetherEngineVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AetherEngineVideo"
        component={AetherEngineVideo}
        durationInFrames={1905}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
