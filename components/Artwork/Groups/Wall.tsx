"use client";

import Frame from "../Objects/Frame";
import Tape from "../Objects/Tape";
import Lamp from "../Objects/Lamp";

export default function Wall() {
  return (
    <g id="wall">
      <Frame
        x={940}
        y={440}
        scale={1}
        rotation={0}
      />

      <Tape
        x={940}
        y={205}
        scale={1}
        rotation={-7}
      />

      <Lamp
        x={1030}
        y={650}
        scale={0.95}
        rotation={-12}
      />
    </g>
  );
}