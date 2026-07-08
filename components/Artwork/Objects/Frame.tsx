"use client";

import type { SceneObjectProps } from "../Builder/types";

export default function Frame({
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
      {/* Outer Frame */}

      <rect
        x={-185}
        y={-235}
        width={370}
        height={470}
        rx={3}
        fill="none"
        stroke="#4b4b4b"
        strokeWidth={3}
      />

      {/* Inner Mount */}

      <rect
        x={-165}
        y={-215}
        width={330}
        height={430}
        fill="#faf9f5"
        stroke="#6a6a6a"
        strokeWidth={1.5}
      />

      {/* Mount border */}

      <rect
        x={-145}
        y={-195}
        width={290}
        height={390}
        fill="none"
        stroke="#8a8a8a"
        strokeWidth={1}
        strokeDasharray="2 5"
        opacity=".55"
      />

      {/* Centre guide */}

      <line
        x1="-145"
        y1="0"
        x2="145"
        y2="0"
        stroke="#d0d0d0"
        strokeWidth=".8"
      />

      <line
        x1="0"
        y1="-195"
        x2="0"
        y2="195"
        stroke="#d0d0d0"
        strokeWidth=".8"
      />

      {/* Project Placeholder */}

      <text
        x="0"
        y="-12"
        textAnchor="middle"
        fontSize="18"
        fill="#999"
        fontFamily="IBM Plex Sans"
      >
        PROJECT
      </text>

      <text
        x="0"
        y="18"
        textAnchor="middle"
        fontSize="18"
        fill="#999"
        fontFamily="IBM Plex Sans"
      >
        GOES HERE
      </text>
    </g>
  );
}