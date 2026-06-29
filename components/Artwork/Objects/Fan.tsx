"use client";

import { SceneObjectProps } from "./types";

export default function Fan({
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
        scale(${scale})
        rotate(${rotation})
      `}
      opacity={opacity}
    >
      {/* Stand */}
      <line
        x1="0"
        y1="40"
        x2="0"
        y2="105"
        stroke="#555"
        strokeWidth="2"
      />

      <ellipse
        cx="0"
        cy="118"
        rx="28"
        ry="8"
        fill="none"
        stroke="#555"
        strokeWidth="2"
      />

      {/* Cage */}

      <circle
        r="42"
        fill="none"
        stroke="#555"
        strokeWidth="2"
      />

      <circle
        r="35"
        fill="none"
        stroke="#555"
        strokeWidth="1"
      />

      {/* Spokes */}

      {[0,45,90,135].map(angle => (

        <line
          key={angle}
          x1="0"
          y1="-35"
          x2="0"
          y2="35"
          stroke="#777"
          strokeWidth="1"
          transform={`rotate(${angle})`}
        />

      ))}

      {/* Blades */}

      <g id="fan-blades">

        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0"
          to="360"
          dur="12s"
          repeatCount="indefinite"
        />

        {[0,120,240].map(angle => (

          <ellipse
            key={angle}
            cx="0"
            cy="-18"
            rx="9"
            ry="20"
            fill="none"
            stroke="#555"
            strokeWidth="2"
            transform={`rotate(${angle})`}
          />

        ))}

      </g>

      {/* Hub */}

      <circle
        r="6"
        fill="white"
        stroke="#555"
        strokeWidth="2"
      />
    </g>
  );
}