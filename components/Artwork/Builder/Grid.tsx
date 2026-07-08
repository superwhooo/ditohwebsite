"use client";

type GridProps = {
  width?: number;
  height?: number;
  size?: number;
};

export default function Grid({
  width = 1366,
  height = 768,
  size = 32,
}: GridProps) {
  const vertical = [];
  const horizontal = [];

  for (let x = 0; x <= width; x += size) {
    vertical.push(
      <line
        key={`v-${x}`}
        x1={x}
        y1={0}
        x2={x}
        y2={height}
      />
    );
  }

  for (let y = 0; y <= height; y += size) {
    horizontal.push(
      <line
        key={`h-${y}`}
        x1={0}
        y1={y}
        x2={width}
        y2={y}
      />
    );
  }

  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "visible",
        pointerEvents: "none",
      }}
    >
      <g
        stroke="#d8d8d8"
        strokeWidth="1"
        opacity=".55"
      >
        {vertical}
        {horizontal}
      </g>
    </svg>
  );
}