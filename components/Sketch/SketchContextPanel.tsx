"use client";

import styles from "./SketchContextPanel.module.css";
import type { SketchTool } from "./useSketch";

type Props = {
  tool: SketchTool;
};

export default function SketchContextPanel({ tool }: Props) {
  switch (tool) {
    case "pencil":
      return (
        <div className={styles.panel}>
          <div className={styles.title}>HB Pencil</div>

          <div className={styles.options}>
            <button className={styles.active}>2B</button>
            <button>HB</button>
            <button>2H</button>
          </div>
        </div>
      );

    case "pen":
      return (
        <div className={styles.panel}>
          <div className={styles.title}>Blue Pen</div>

          <div className={styles.options}>
            <button>0.3</button>
            <button className={styles.active}>0.5</button>
            <button>0.8</button>
          </div>
        </div>
      );

    case "marker":
      return (
        <div className={styles.panel}>
          <div className={styles.title}>Marker</div>

          <div className={styles.options}>
            <button className={styles.active}>Black</button>
            <button>Red</button>
          </div>
        </div>
      );

    case "erase":
      return (
        <div className={styles.panel}>
          <div className={styles.title}>Eraser</div>

          <div className={styles.options}>
            <button>Small</button>
            <button className={styles.active}>Medium</button>
            <button>Large</button>
          </div>
        </div>
      );

    default:
      return null;
  }
}