import styles from "./StrangeForms.module.css";

export default function StrangeForms() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>

        <p className={`body-sm ${styles.intro}`}>
          To us, ideas reveal themselves in strange forms.
        </p>

        <ul className={styles.forms}>
          <li className="display-md">Sometimes as films.</li>
          <li className="display-md">Sometimes as photographs.</li>
          <li className="display-md">Sometimes as brands.</li>
          <li className="display-md">Sometimes as websites.</li>
          <li className="display-md">Sometimes as campaigns.</li>
          <li className="display-md">Sometimes as products.</li>
          <li className="display-md">Sometimes as entire businesses.</li>
        </ul>

        <p className={`body-sm ${styles.outro}`}>
          And sometimes as entirely new problems.
        </p>

      </div>
    </section>
  );
}