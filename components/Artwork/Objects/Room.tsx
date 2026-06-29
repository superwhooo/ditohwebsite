"use client";

export default function Room() {
  return (
    <g
      id="room"
      stroke="#666"
      strokeWidth="2"
      fill="none"
      opacity={0.75}
    >
      {/* Back wall */}

      <rect
        x="170"
        y="180"
        width="980"
        height="520"
      />

      {/* Left wall */}

      <line
        x1="170"
        y1="180"
        x2="0"
        y2="90"
      />

      <line
        x1="170"
        y1="700"
        x2="0"
        y2="760"
      />

      {/* Right wall */}

      <line
        x1="1150"
        y1="180"
        x2="1366"
        y2="90"
      />

      <line
        x1="1150"
        y1="700"
        x2="1366"
        y2="760"
      />

      {/* Desk Plane */}

      <path
        d="
          M 120 700
          L 1195 700
          L 1366 760
          L 0 760
          Z
        "
      />
    </g>
  );
}