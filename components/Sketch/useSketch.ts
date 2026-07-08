"use client";

import { useCallback, useRef, useState } from "react";

export type SketchTool =
  | "pencil"
  | "pen"
  | "marker"
  | "erase";

export function useSketch() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

const [tool, setTool] = useState<SketchTool>("pencil");
  const [isDrawing, setIsDrawing] = useState(false);

  const lastPoint = useRef({ x: 0, y: 0 });

  const getContext = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    return canvas.getContext("2d");
  }, []);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();

    const image = canvas
      .getContext("2d")
      ?.getImageData(0, 0, canvas.width, canvas.height);

    canvas.width = rect.width;
    canvas.height = rect.height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (image) {
      ctx.putImageData(image, 0, 0);
    }
  }, []);

  const start = useCallback((x: number, y: number) => {
    lastPoint.current = { x, y };
    setIsDrawing(true);
  }, []);

  const stop = useCallback(() => {
    setIsDrawing(false);
  }, []);

  const draw = useCallback(
    (x: number, y: number) => {
      if (!isDrawing) return;

      const ctx = getContext();
      if (!ctx) return;

      if (tool === "erase") {
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 18;
        ctx.globalAlpha = 0.18;
      } else {
        ctx.globalCompositeOperation = "source-over";

        const dx = x - lastPoint.current.x;
        const dy = y - lastPoint.current.y;
        const speed = Math.sqrt(dx * dx + dy * dy);
        
        switch (tool) {
        
          case "pencil":
        
            ctx.strokeStyle = "#3a3a3a";
        
            ctx.lineWidth = Math.max(
              1.1,
              2.3 - speed * 0.04
            );
        
            ctx.globalAlpha = Math.min(
              0.55,
              0.30 + speed * 0.006
            );
        
            break;
        
          case "pen":
        
            ctx.strokeStyle = "#1d3557";
        
            ctx.lineWidth = 2;
        
            ctx.globalAlpha = 1;
        
            break;
        
          case "marker":
        
            ctx.strokeStyle = "#e64545";
            ctx.lineCap = "square";
            ctx.lineWidth = 20;
        
            ctx.globalAlpha = .2;
        
            break;
        
        }      }

      ctx.beginPath();
      ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();

      lastPoint.current = { x, y };
    },
    [tool, isDrawing, getContext]
  );

  const clear = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, []);

  return {
    canvasRef,

    tool,
    setTool,

    resize,

    start,
    stop,
    draw,

    clear,
  };
}