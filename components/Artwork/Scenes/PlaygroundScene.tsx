"use client";

import Grid from "../Objects/Grid";
import Room from "../Objects/Room";

export default function PlaygroundScene() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
        background: "#faf9f5",
      }}
    >
      <Grid />
      <Room />
    </section>
  );
}