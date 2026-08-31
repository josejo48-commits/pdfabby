import React from "react";
import { COLORS } from "./constants";

const WALL = "#242320";
const FLOOR = "#0d0c0a";
const DESK = "#332c22";
const DESK_DARK = "#231d16";
const PERSON = "#4a443c";
const SHADOW = "#020202";
const PAPER = "#5a5347";
const MONITOR = "#2a2822";

export const HookIllustration: React.FC<{ opacity?: number }> = ({ opacity = 1 }) => {
  return (
    <svg
      viewBox="0 0 1080 1920"
      width="100%"
      height="100%"
      style={{ position: "absolute", inset: 0, opacity }}
      preserveAspectRatio="xMidYMax slice"
    >
      <defs>
        <filter id="hookGlow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="45" />
        </filter>
      </defs>

      <rect x="60" y="700" width="960" height="920" fill={WALL} />
      <rect x="0" y="1620" width="1080" height="300" fill={FLOOR} />

      {/* looming shadow figure, hunched over the person */}
      <g fill={SHADOW}>
        <path
          d="M 630 720 Q 560 700 520 760 Q 478 822 520 882 Q 478 950 458 1100
             Q 438 1310 480 1560 L 985 1560 Q 1005 1190 900 950
             Q 860 800 760 740 Q 700 710 630 720 Z"
        />
        <path d="M 610 700 L 630 630 L 655 700 Z" />
        <path d="M 660 690 L 690 610 L 710 690 Z" />
        <path d="M 715 690 L 750 620 L 765 695 Z" />
        <path d="M 770 700 L 805 640 L 815 705 Z" />
      </g>

      <rect x="140" y="1430" width="650" height="26" fill={DESK} />
      <rect x="160" y="1456" width="610" height="230" fill={DESK_DARK} />
      <rect x="180" y="1686" width="26" height="150" fill={DESK_DARK} />
      <rect x="690" y="1686" width="26" height="150" fill={DESK_DARK} />

      <rect x="190" y="1390" width="150" height="18" fill={PAPER} />
      <rect x="205" y="1372" width="128" height="18" fill={PAPER} />
      <rect x="215" y="1354" width="108" height="18" fill={PAPER} />

      <rect x="380" y="1230" width="240" height="190" rx="8" fill={MONITOR} stroke="#54503f" strokeWidth="6" />
      <rect x="402" y="1252" width="196" height="140" fill="#0d0c08" />
      <rect x="475" y="1420" width="50" height="26" fill={MONITOR} />
      <rect x="445" y="1446" width="110" height="14" fill={MONITOR} />

      <circle cx="666" cy="1290" r="140" fill={COLORS.yellow} opacity={0.2} filter="url(#hookGlow)" />
      <rect x="660" y="1290" width="14" height="140" fill="#54503f" />
      <path d="M 600 1290 L 730 1290 L 690 1220 L 640 1220 Z" fill={COLORS.yellow} opacity={0.9} />

      {/* person, hunched at the desk holding their head */}
      <g fill={PERSON}>
        <ellipse cx="400" cy="1560" rx="95" ry="115" />
        <circle cx="452" cy="1418" r="46" />
        <path d="M 452 1440 Q 508 1466 486 1522 L 442 1540 Q 420 1478 452 1440 Z" />
      </g>

      <rect x="345" y="1660" width="140" height="24" fill={DESK_DARK} />
      <rect x="365" y="1684" width="16" height="160" fill={DESK_DARK} />
      <rect x="450" y="1684" width="16" height="160" fill={DESK_DARK} />
    </svg>
  );
};
