
import React from "react";
import { AbsoluteFill } from "remotion";
import { Scene3D } from "./Scene3D";

export type HelloWorldProps = {
  readonly titleText: string;
  readonly titleColor: string;
};

export const HelloWorld: React.FC<HelloWorldProps> = ({
  titleText,
  titleColor,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#101923" }}>
      <AbsoluteFill>
        <Scene3D />
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          top: 100,
          width: "100%",
          textAlign: "center",
          color: "#ffcc33",
          fontSize: 62,
          fontWeight: 900,
          fontFamily: "Arial",
          textShadow: "0 4px 12px black",
        }}
      >
        BAHAYA DI TEMPAT KERJA!
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 150,
          width: "100%",
          textAlign: "center",
          color: titleColor,
          fontSize: 48,
          fontWeight: 900,
          fontFamily: "Arial",
          padding: 25,
        }}
      >
        {titleText}
      </div>
    </AbsoluteFill>
  );
};
