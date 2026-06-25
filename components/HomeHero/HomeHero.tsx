import styles from "./HomeHero.module.css";

export default function HomeHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
      <h1 className="display-lg">
          We ask questions.
          <br />
          We build things.
          <br />
          We notice things
          <br />
          that others can't unsee.
        </h1>

        <p className="body-sm">
          To us, ideas reveal themselves in strange forms.
        </p>
      </div>
    </section>
  );
}