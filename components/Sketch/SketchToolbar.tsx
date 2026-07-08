"use client";

import { useState } from "react";
import styles from "./SketchToolbar.module.css";

import {
  Pencil,
  PenTool,
  Highlighter,
  Eraser,
  Palette,
  Trash2,
} from "lucide-react";

import SketchContextPanel from "./SketchContextPanel";
import type { SketchTool } from "./useSketch";

type SketchToolbarProps = {
  tool: SketchTool;
  setTool: (tool: SketchTool) => void;
  clear: () => void;
};

export default function SketchToolbar({
  tool,
  setTool,
  clear,
}: SketchToolbarProps) {
  type Panel =
  SketchTool | "colour";

const [openPanel, setOpenPanel] =
  useState<Panel | null>(null);

  const toggleTool = (selectedTool: SketchTool) => {
    setTool(selectedTool);

    setOpenPanel((current) =>
      current === selectedTool ? null : selectedTool
    );
  };

  return (
    <div className={styles.toolbar}>
{openPanel === "colour" ? (
  const [currentColour, setCurrentColour] = useState("#1565C0");
  const restoreDefaults = () => {
    setCurrentColour("#1565C0");
  
    // We'll reset the tool presets later.
  };

  <ColourPanel
    colour={currentColour}
    onChange={setCurrentColour}
    onReset={restoreDefaults}
  />
) : openPanel ? (
  <SketchContextPanel
    tool={openPanel}
    onClose={() => setOpenPanel(null)}
  />
) : null}

      <div className={styles.primary}>
        {/* Pencil */}

        <button
          className={`${styles.button} ${
            tool === "pencil" ? styles.active : ""
          }`}
          onClick={() => toggleTool("pencil")}
        >
          <Pencil size={18} />
        </button>

        {/* Pen */}

        <button
          className={`${styles.button} ${
            tool === "pen" ? styles.active : ""
          }`}
          onClick={() => toggleTool("pen")}
        >
          <PenTool size={18} />
        </button>

        {/* Marker */}

        <button
          className={`${styles.button} ${
            tool === "marker" ? styles.active : ""
          }`}
          onClick={() => toggleTool("marker")}
        >
          <Highlighter size={18} />
        </button>

        {/* Eraser */}

        <button
          className={`${styles.button} ${
            tool === "erase" ? styles.active : ""
          }`}
          onClick={() => toggleTool("erase")}
        >
          <Eraser size={18} />
        </button>

        <div className={styles.divider} />

        {/* ColourPicker */}

    {openPanel && (
  <SketchContextPanel
    tool={openPanel as SketchTool}
    onClose={() => setOpenPanel(null)}
  />
)}
>
  <Palette size={18} />
</button>

        {/* Clear */}

        <button
          className={styles.button}
          onClick={clear}
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}