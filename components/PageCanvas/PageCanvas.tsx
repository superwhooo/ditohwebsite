"use client";

import styles from "./PageCanvas.module.css";

import { useSketch } from "@/components/Sketch";
import {
  SketchCanvas,
  SketchToolbar,
} from "@/components/Sketch";

type PageCanvasProps = {
  hero: React.ReactNode;
  feature: React.ReactNode;
};

export default function PageCanvas({
  hero,
  feature,
}: PageCanvasProps) {
  const sketch = useSketch();

  return (
    <section className={styles.canvas}>
      <div className={styles.content}>

        <aside className={styles.hero}>
          {hero}
        </aside>

        <div className={styles.stage}>

          {feature}

          <SketchToolbar
  tool={sketch.tool}
  setTool={sketch.setTool}
  clear={sketch.clear}
/>
</div>

          <div className={styles.paper}>
            <SketchCanvas sketch={sketch} />
          </div>

      

      </div>
    </section>
  );
}