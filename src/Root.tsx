
import React from "react";
import { Composition } from "remotion";
import { HelloWorld } from "./HelloWorld";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="KecelakaanKerja"
      component={HelloWorld}
      durationInFrames={1800}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        titleText: "DETIK-DETIK SEBELUM KECELAKAAN!",
        titleColor: "#ffffff",
      }}
    />
  );
};
