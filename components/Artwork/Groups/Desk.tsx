"use client";

import Desk from "../Objects/Desk";
import Fan from "../Objects/Fan";
import Books from "../Objects/Books";
import Notebook from "../Objects/Notebook";

export default function DeskGroup() {
  return (
    <g id="desk">

      <Desk
        x={680}
        y={660}
      />

      <Fan
        x={300}
        y={585}
        scale={1.4}
      />

      <Notebook
        x={650}
        y={640}
        scale={1.4}
        rotation={-3}
      />

      <Books
        x={985}
        y={635}
        scale={1.2}
      />

    </g>
  );
}