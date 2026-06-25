import styles from "./PageCanvas.module.css";

type PageCanvasProps = {
  artwork?: React.ReactNode;
  hero: React.ReactNode;
  feature?: React.ReactNode;
};

export default function PageCanvas({
  artwork,
  hero,
  feature,
}: PageCanvasProps) {
  return (
    <section className={styles.canvas}>
      <div className={styles.artwork}>
        {artwork}
      </div>

      <div className={styles.overlay} />

      <div className={styles.content}>
        <aside className={styles.hero}>
          {hero}
        </aside>

        <section className={styles.feature}>
          {feature}
        </section>
      </div>
    </section>
  );
}