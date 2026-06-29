"use client";

import { SceneObjectProps } from "./types";

export default function Notebook({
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
      {/* left page */}

      <path
        d="
          M -60 -18
          Q -15 -34 0 -8
          Q -18 18 -60 6
          Z
        "
      />

      {/* right page */}

      <path
        d="
          M 60 -18
          Q 15 -34 0 -8
          Q 18 18 60 6
          Z
        "
      />

      {/* centre */}

      <line
        x1="0"
        y1="-8"
        x2="0"
        y2="8"
      />
    </g>
  );
}