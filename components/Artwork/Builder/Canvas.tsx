"use client";

import Room from "../Objects/Room";
import DeskGroup from "../Groups/Desk";
import Frame from "../Objects/Frame";
import Fan from "../Objects/Fan";
import Lamp from "../Objects/Lamp";
import Books from "../Objects/Books";
import Notebook from "../Objects/Notebook";

import SelectionBox from "./SelectionBox";

import { SceneState } from "./types";

interface Props {
  scene: SceneState;
  selectObject: (id: string) => void;
}

export default function Canvas({
  scene,
  selectObject,
}: Props) {
  const room = scene.objects.find(o => o.id === "room")!;
  const desk = scene.objects.find(o => o.id === "desk")!;
  const frame = scene.objects.find(o => o.id === "frame")!;
  const fan = scene.objects.find(o => o.id === "fan")!;
  const lamp = scene.objects.find(o => o.id === "lamp")!;
  const books = scene.objects.find(o => o.id === "books")!;
  const notebook = scene.objects.find(o => o.id === "notebook")!;

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1600 900"
      style={{
        background: "#f8f5ef",
      }}
    >
      <g
        onClick={() => selectObject("room")}
        style={{ cursor: "pointer" }}
      >
        <Room />
      </g>

      <g
        onClick={() => selectObject("desk")}
        style={{ cursor: "pointer" }}
      >
        <DeskGroup />
      </g>

      <g
        onClick={() => selectObject("frame")}
      >
        <Frame
          x={frame.x}
          y={frame.y}
          scale={frame.scale}
          rotation={frame.rotation}
          opacity={frame.opacity}
        />

        {scene.selected === "frame" && (
          <SelectionBox
            x={frame.x - 185}
            y={frame.y - 235}
            width={370}
            height={470}
          />
        )}
      </g>

      <g
        onClick={() => selectObject("fan")}
      >
        <Fan />

        {scene.selected === "fan" && (
          <SelectionBox
            x={fan.x-70}
            y={fan.y-110}
            width={140}
            height={220}
          />
        )}
      </g>

      <g
        onClick={() => selectObject("lamp")}
      >
        <Lamp />
      </g>

      <g
        onClick={() => selectObject("books")}
      >
        <Books />
      </g>

      <g
        onClick={() => selectObject("notebook")}
      >
        <Notebook />
      </g>
    </svg>
  );
}