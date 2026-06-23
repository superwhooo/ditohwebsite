import styles from "./CurrentBuildStatus.module.css";

export default function CurrentBuildStatus() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <p className={styles.kicker}>
          Right now, we're solving a few of our own.
        </p>

        <h2 className={styles.heading}>
  We're currently building:
</h2>

<ul className={styles.list}>
  <li className={styles.listItem}>our website</li>
  <li className={styles.listItem}>our systems</li>
  <li className={styles.listItem}>our first few partnerships</li>
</ul>

        <p className={styles.outro}>
          One thing we're fairly certain about.
        </p>

        <p className={styles.statement}>
          Our work? We take seriously.
          <br />
          Ourselves? Not so much.
        </p>
      </div>
    </section>
  );
}