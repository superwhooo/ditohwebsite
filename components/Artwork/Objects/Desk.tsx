"use client";

import { SceneObjectProps } from "./types";

export default function Desk({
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
      strokeLinejoin="round"
    >
      {/* tabletop */}

      <polygon
        points="
        -560,0
        560,0
        700,60
        -700,60
      "
      />

      {/* left front edge */}

      <line
        x1="-560"
        y1="0"
        x2="-700"
        y2="60"
      />

      {/* right front edge */}

      <line
        x1="560"
        y1="0"
        x2="700"
        y2="60"
      />

    </g>
  );
}