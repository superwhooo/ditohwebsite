"use client";

import Wall from "../Groups/Wall";
import Desk from "../Groups/Desk";

export default function PlaygroundScene() {
  return (
    <main
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: "#f7f5ef",
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1366 768"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Grid */}

        <defs>
          <pattern
            id="grid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="#d8d6cf"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect
          width="1366"
          height="768"
          fill="url(#grid)"
        />

        {/* Room */}

        <g
          stroke="#555"
          strokeWidth="2"
          fill="none"
        >
          <line x1="250" y1="180" x2="1115" y2="180" />

          <line x1="250" y1="180" x2="250" y2="630" />

          <line x1="1115" y1="180" x2="1115" y2="630" />

          <line x1="250" y1="630" x2="1115" y2="630" />

          <line x1="0" y1="70" x2="250" y2="180" />

          <line x1="1366" y1="70" x2="1115" y2="180" />

          <line x1="0" y1="768" x2="250" y2="630" />

          <line x1="1366" y1="768" x2="1115" y2="630" />
        </g>

        <Wall />

        <Desk />

      </svg>
    </main>
  );
}