"use client";

import { SceneObject } from "./types";

interface SidebarProps {
  objects: SceneObject[];
  selected: string;
  onSelect: (id: string) => void;
}

export default function Sidebar({
  objects,
  selected,
  onSelect,
}: SidebarProps) {
  return (
    <aside
      style={{
        width: 260,
        borderRight: "1px solid #ddd",
        padding: 20,
        overflowY: "auto",
        background: "#fafafa",
      }}
    >
      <h2
        style={{
          marginTop: 0,
          marginBottom: 20,
          fontSize: 18,
        }}
      >
        Scene Objects
      </h2>

      {objects.map((object) => (
        <button
          key={object.id}
          onClick={() => onSelect(object.id)}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",

            width: "100%",

            marginBottom: 8,

            padding: "12px 14px",

            cursor: "pointer",

            border:
              selected === object.id
                ? "2px solid #111"
                : "1px solid #ddd",

            background:
              selected === object.id
                ? "#efefef"
                : "#fff",

            borderRadius: 8,

            transition: ".15s",
          }}
        >
          <span>{object.name}</span>

          <span
            style={{
              opacity: object.visible ? 1 : 0.25,
            }}
          >
            👁
          </span>
        </button>
      ))}
    </aside>
  );
}