import styles from "./CurrentBuildStatus.module.css";

export default function CurrentBuildStatus() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>

        <p className={`body-sm ${styles.kicker}`}>
          Right now, we're solving a few of our own.
        </p>

        <h2 className={`heading-sm ${styles.heading}`}>
          We're currently building:
        </h2>

        <ul className={styles.list}>
          <li className={`body ${styles.listItem}`}>our website</li>
          <li className={`body ${styles.listItem}`}>our systems</li>
          <li className={`body ${styles.listItem}`}>our first few partnerships</li>
        </ul>

        <p className={`body-sm ${styles.outro}`}>
          One thing we're fairly certain about.
        </p>

        <p className={`display-md ${styles.statement}`}>
          Our work? We take seriously.
          <br />
          Ourselves? Not so much.
        </p>

      </div>
    </section>
  );
}