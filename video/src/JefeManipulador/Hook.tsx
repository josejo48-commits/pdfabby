import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, COLORS, FONT_FAMILY } from "./constants";
import { HookIllustration } from "./HookIllustration";

const DURATION = 150;

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1Enter = spring({ frame, fps, config: { damping: 200 } });
  const line1Opacity = interpolate(line1Enter, [0, 1], [0, 1], CLAMP);
  const line1Y = interpolate(line1Enter, [0, 1], [30, 0], CLAMP);

  const line2Enter = spring({ frame, fps, delay: 55, config: { damping: 200 } });
  const line2Opacity = interpolate(line2Enter, [0, 1], [0, 1], CLAMP);
  const line2Y = interpolate(line2Enter, [0, 1], [30, 0], CLAMP);

  const fadeOut = interpolate(frame, [DURATION - 25, DURATION], [1, 0], CLAMP);

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background, opacity: fadeOut }}>
      <HookIllustration opacity={0.9} />

      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, ${COLORS.background} 0%, ${COLORS.background} 36%, rgba(17,17,17,0.5) 55%, rgba(17,17,17,0.1) 78%)`,
        }}
      />

      <AbsoluteFill
        style={{
          justifyContent: "flex-start",
          alignItems: "center",
          paddingTop: 150,
          paddingLeft: 80,
          paddingRight: 80,
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontWeight: 800,
            fontSize: 58,
            color: COLORS.white,
            textAlign: "center",
            lineHeight: 1.35,
            opacity: line1Opacity,
            transform: `translateY(${line1Y}px)`,
          }}
        >
          Si tu jefe te hace sentir culpable por poner un límite...
        </div>
        <div
          style={{
            marginTop: 56,
            fontFamily: FONT_FAMILY,
            fontWeight: 800,
            fontSize: 64,
            color: COLORS.accent,
            textAlign: "center",
            lineHeight: 1.35,
            opacity: line2Opacity,
            transform: `translateY(${line2Y}px)`,
          }}
        >
          ...esto es manipulación, no liderazgo.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
