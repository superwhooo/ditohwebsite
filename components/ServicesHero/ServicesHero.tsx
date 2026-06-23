import styles from "./ServicesHero.module.css";

export default function ServicesHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.label}>02 / Services</p>

        <h1 className={styles.heading}>
         Our tools.
          <br />
         Your advantage.
        </h1>

        <div className={styles.copy}>
          <p>Different tools.</p>
          <p>Different minds.</p>
          <p>One objective—</p>
          <p>Build what matters.</p>
        </div>
      </div>
    </section>
  );
}