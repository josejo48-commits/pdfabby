import React from "react";
import { AbsoluteFill, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, COLORS, FONT_FAMILY } from "./constants";

type ClosingLineProps = {
  text: string;
  color: string;
  durationInFrames: number;
  fadeOutAt?: number;
};

const ClosingLine: React.FC<ClosingLineProps> = ({ text, color, durationInFrames, fadeOutAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 200 } });
  const opacityIn = interpolate(enter, [0, 1], [0, 1], CLAMP);
  const y = interpolate(enter, [0, 1], [40, 0], CLAMP);

  const fadeOut = fadeOutAt
    ? interpolate(frame, [fadeOutAt, durationInFrames], [1, 0], CLAMP)
    : 1;

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: 90 }}>
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontWeight: 800,
          fontSize: 64,
          color,
          textAlign: "center",
          lineHeight: 1.35,
          opacity: opacityIn * fadeOut,
          transform: `translateY(${y}px)`,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

export const ClosingScene: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      <Sequence durationInFrames={150} name="Cierre 1">
        <ClosingLine
          text="Un buen jefe te exige con claridad."
          color={COLORS.white}
          durationInFrames={150}
          fadeOutAt={120}
        />
      </Sequence>
      <Sequence from={150} durationInFrames={150} name="Cierre 2">
        <ClosingLine
          text="Uno manipulador te controla con culpa."
          color={COLORS.accent}
          durationInFrames={150}
          fadeOutAt={120}
        />
      </Sequence>
      <Sequence from={300} durationInFrames={150} name="Cierre 3">
        <ClosingLine
          text="Aprende a notar la diferencia."
          color={COLORS.yellow}
          durationInFrames={150}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
