import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CLAMP, COLORS, FONT_FAMILY } from "./constants";
import { ShieldIcon } from "./ShieldIcon";

type TacticSceneProps = {
  title: string;
  body: string;
  protectionText: string;
  durationInFrames?: number;
};

export const TacticScene: React.FC<TacticSceneProps> = ({
  title,
  body,
  protectionText,
  durationInFrames = 300,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleEnter = spring({ frame, fps, delay: 0, config: { damping: 200 } });
  const bodyEnter = spring({ frame, fps, delay: 15, config: { damping: 200 } });
  const protectionEnter = spring({ frame, fps, delay: 40, config: { damping: 200 } });

  const fadeOutStart = durationInFrames - 40;
  const fadeOut = interpolate(frame, [fadeOutStart, durationInFrames], [1, 0], CLAMP);

  const titleOpacity = interpolate(titleEnter, [0, 1], [0, 1], CLAMP);
  const titleY = interpolate(titleEnter, [0, 1], [-40, 0], CLAMP);

  const bodyOpacity = interpolate(bodyEnter, [0, 1], [0, 1], CLAMP);
  const bodyY = interpolate(bodyEnter, [0, 1], [50, 0], CLAMP);

  const protectionOpacity = interpolate(protectionEnter, [0, 1], [0, 1], CLAMP);
  const protectionY = interpolate(protectionEnter, [0, 1], [50, 0], CLAMP);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        opacity: fadeOut,
        padding: "140px 90px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontWeight: 800,
          fontSize: 52,
          color: COLORS.yellow,
          textAlign: "left",
          lineHeight: 1.3,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontWeight: 700,
          fontSize: 58,
          color: COLORS.white,
          textAlign: "center",
          lineHeight: 1.35,
          whiteSpace: "pre-line",
          opacity: bodyOpacity,
          transform: `translateY(${bodyY}px)`,
        }}
      >
        {body}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          opacity: protectionOpacity,
          transform: `translateY(${protectionY}px)`,
        }}
      >
        <ShieldIcon size={56} color={COLORS.yellow} />
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontWeight: 700,
            fontSize: 34,
            color: COLORS.yellow,
            lineHeight: 1.3,
          }}
        >
          {protectionText}
        </span>
      </div>
    </AbsoluteFill>
  );
};
