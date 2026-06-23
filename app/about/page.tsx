import NoticeBoard from "@/components/NoticeBoard/NoticeBoard";
import styles from "./About.module.css";

export default function AboutPage() {
  return (
    <main className="page">
      <section className="hero">

      <span className={styles.sectionLabel}>
        04 / ABOUT
        </span>

        <h1 className={styles.heroTitle}>
         A small team.
         <br />
        A big curiosity.
        </h1>
    

        <p className={styles.introCopy}>
          We come from different places.
          Different disciplines.
          Different obsessions.
          But we see the world the same way.
        </p>

        <NoticeBoard />

      </section>
    </main>
  );
}