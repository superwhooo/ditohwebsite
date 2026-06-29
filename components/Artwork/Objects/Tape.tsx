"use client";

import { SceneObjectProps } from "./types";

export default function Tape({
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
    >
      <path
        d="
          M -62 -12
          L 62 -6
          L 56 12
          L -56 8
          Z
        "
        fill="none"
        stroke="#555"
        strokeWidth="2"
      />

      <line
        x1="-50"
        y1="-8"
        x2="50"
        y2="-4"
        stroke="#888"
        strokeWidth="1"
        strokeDasharray="4 6"
      />

      <line
        x1="-46"
        y1="4"
        x2="46"
        y2="8"
        stroke="#888"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
    </g>
  );
}