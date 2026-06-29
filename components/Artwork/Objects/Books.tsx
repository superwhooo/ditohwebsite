"use client";

import { SceneObjectProps } from "./types";

export default function Books({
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
      {/* Bottom */}
      <rect
        x="-42"
        y="10"
        width="84"
        height="16"
        fill="none"
        stroke="#555"
        strokeWidth="2"
      />

      {/* Middle */}
      <rect
        x="-38"
        y="-6"
        width="76"
        height="16"
        fill="none"
        stroke="#555"
        strokeWidth="2"
      />

      {/* Top */}
      <rect
        x="-34"
        y="-22"
        width="68"
        height="16"
        fill="none"
        stroke="#555"
        strokeWidth="2"
      />

      {/* Page lines */}

      <line x1="-30" y1="-14" x2="28" y2="-14" stroke="#999" strokeWidth="1"/>
      <line x1="-34" y1="2" x2="34" y2="2" stroke="#999" strokeWidth="1"/>
      <line x1="-38" y1="18" x2="38" y2="18" stroke="#999" strokeWidth="1"/>

    </g>
  );
}