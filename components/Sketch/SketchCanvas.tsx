"use client";

import { useEffect } from "react";
import { useSketch } from "./useSketch";

type SketchCanvasProps = {
  sketch: ReturnType<typeof useSketch>;
};

export default function SketchCanvas({
  sketch,
}: SketchCanvasProps) {
  const {
    canvasRef,
    tool,
    resize,
    start,
    stop,
    draw,
  } = sketch;

  useEffect(() => {
    resize();

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, [resize]);

  function getPoint(
    e: React.PointerEvent<HTMLCanvasElement>
  ) {
    const rect = e.currentTarget.getBoundingClientRect();

    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  function handlePointerDown(
    e: React.PointerEvent<HTMLCanvasElement>
  ) {
    e.currentTarget.setPointerCapture(e.pointerId);

    const point = getPoint(e);

    start(point.x, point.y);
  }

  function handlePointerMove(
    e: React.PointerEvent<HTMLCanvasElement>
  ) {
    const point = getPoint(e);

    draw(point.x, point.y);
  }

  function handlePointerUp() {
    stop();
  }

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        touchAction: "none",
        cursor:
          tool === "erase"
            ? "cell"
            : "crosshair",
      }}
    />
  );
}