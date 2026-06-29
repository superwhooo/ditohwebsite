"use client";

import { SceneObjectProps } from "./types";

export default function Lamp({
  x,
  y,
  scale = 1,
  rotation = 0,
  opacity = 1,
}: SceneObjectProps) {
  return (
    <g
      transform={`
        translate(${x} ${y})
        rotate(${rotation})
        scale(${scale})
      `}
      opacity={opacity}
      stroke="#555"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Base */}
      <ellipse cx="0" cy="0" rx="32" ry="10" />

      {/* Lower arm */}
      <line x1="0" y1="-4" x2="-20" y2="-70" />

      {/* Joint */}
      <circle cx="-20" cy="-70" r="5" />

      {/* Upper arm */}
      <line x1="-20" y1="-70" x2="22" y2="-125" />

      {/* Joint */}
      <circle cx="22" cy="-125" r="5" />

      {/* Neck */}
      <line x1="22" y1="-125" x2="42" y2="-155" />

      {/* Shade */}
      <path d="
        M 18 -150
        L 62 -145
        L 48 -175
        L 6 -178
        Z
      " />

      {/* Bulb */}
      <circle cx="34" cy="-150" r="3" />
    </g>
  );
}