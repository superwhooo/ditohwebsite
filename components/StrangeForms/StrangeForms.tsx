import styles from "./StrangeForms.module.css";

export default function StrangeForms() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
    

        <ul className={styles.forms}>
          <li>Sometimes as films.</li>
          <li>Sometimes as photographs.</li>
          <li>Sometimes as brands.</li>
          <li>Sometimes as websites.</li>
          <li>Sometimes as campaigns.</li>
          <li>Sometimes as products.</li>
          <li>Sometimes as entire businesses.</li>
        </ul>

        <p className={styles.outro}>
          And sometimes as entirely new problems.
        </p>
      </div>
    </section>
  );
}