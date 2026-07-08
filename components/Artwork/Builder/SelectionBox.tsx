"use client";

interface Props {
  x: number;
  y: number;
  width: number;
  height: number;
}

export default function SelectionBox({
  x,
  y,
  width,
  height,
}: Props) {
  const blue = "#3B82F6";
  const s = 6;

  return (
    <g pointerEvents="none">
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill="none"
        stroke={blue}
        strokeWidth={1.5}
        strokeDasharray="4 4"
      />

      {[
        [x, y],
        [x + width, y],
        [x, y + height],
        [x + width, y + height],
      ].map(([cx, cy], i) => (
        <rect
          key={i}
          x={cx - s / 2}
          y={cy - s / 2}
          width={s}
          height={s}
          fill="white"
          stroke={blue}
          strokeWidth={1.5}
        />
      ))}
    </g>
  );
}