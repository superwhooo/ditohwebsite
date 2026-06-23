import styles from "./PageHero.module.css";

type PageHeroProps = {
  section: string;
  title: string;
  description?: string;
};

export default function PageHero({
  section,
  title,
  description,
}: PageHeroProps) {
  return (
    <section className={styles.hero}>
      <span className={styles.sectionLabel}>
        {section}
      </span>

      <h2 className={styles.title}>
        {title}
      </h2>

      {description && (
        <p className={styles.description}>
          {description}
        </p>
      )}
    </section>
  );
}