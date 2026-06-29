"use client";

export default function Room() {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1366 768"
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      <g
        stroke="#2f2f2f"
        strokeWidth="2"
        fill="none"
        opacity={0.75}
      >
        {/* left wall */}
        <line x1="0" y1="0" x2="340" y2="170" />

        {/* right wall */}
        <line x1="1366" y1="0" x2="1026" y2="170" />

        {/* rear wall */}
        <line x1="340" y1="170" x2="1026" y2="170" />

        {/* left corner */}
        <line x1="340" y1="170" x2="340" y2="650" />

        {/* right corner */}
        <line x1="1026" y1="170" x2="1026" y2="650" />

        {/* floor */}
        <line x1="0" y1="768" x2="340" y2="650" />
        <line x1="1366" y1="768" x2="1026" y2="650" />
        <line x1="340" y1="650" x2="1026" y2="650" />
      </g>
    </svg>
  );
}