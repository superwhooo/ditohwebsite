import styles from "./WorkHero.module.css";

export default function WorkHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.label}>03 / Work</p>

        <h1 className={styles.heading}>
          The project
          <br />
          with you
          <br />
          goes here.
        </h1>

        <p className={styles.cta}>
          Give us a brief.
        </p>
      </div>
    </section>
  );
}