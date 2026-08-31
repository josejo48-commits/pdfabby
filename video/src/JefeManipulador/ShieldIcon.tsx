import React from "react";

export const ShieldIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 56,
  color = "#ffd60a",
}) => {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2L4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3z"
        fill={color}
        opacity={0.15}
        stroke={color}
        strokeWidth={1.5}
      />
      <path
        d="M9 12.5l2 2 4-4.5"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
