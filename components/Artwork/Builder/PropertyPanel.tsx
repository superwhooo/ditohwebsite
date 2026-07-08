"use client";

import { SceneObject } from "./types";

interface Props {
  object?: SceneObject;
  update: (id: string, key: keyof SceneObject, value: number) => void;
}

export default function PropertyPanel({
  object,
  update,
}: Props) {
  if (!object) {
    return (
      <div
        style={{
          padding: 24,
        }}
      >
        Select an object
      </div>
    );
  }

  return (
    <div
      style={{
        width: 280,
        padding: 24,
        borderLeft: "1px solid #ddd",
        background: "#fafafa",
      }}
    >
      <h3>{object.name}</h3>

      <label>X Position</label>

      <input
        type="range"
        min={0}
        max={1366}
        value={object.x}
        onChange={(e) =>
          update(
            object.id,
            "x",
            Number(e.target.value)
          )
        }
        style={{
          width: "100%",
        }}
      />

      <div>{Math.round(object.x)}</div>
    </div>
  );
}