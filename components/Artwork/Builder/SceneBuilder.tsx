"use client";

import useScene from "./hooks/useScene";

import Sidebar from "./Sidebar";
import Canvas from "./Canvas";
import PropertyPanel from "./PropertyPanel";

export default function SceneBuilder() {
  const {
    scene,
    selectObject,
    updateObject,
  } = useScene();

  const selected = scene.objects.find(
    (o) => o.id === scene.selected
  );

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "260px 1fr 280px",
        height: "100vh",
      }}
    >
      <Sidebar
        objects={scene.objects}
        selected={scene.selected}
        onSelect={selectObject}
      />

<Canvas
    scene={scene}
    selectObject={selectObject}
/>
      <PropertyPanel
        object={selected}
        update={(id, key, value) => updateObject(id, { [key]: value })}
      />
    </div>
  );
}