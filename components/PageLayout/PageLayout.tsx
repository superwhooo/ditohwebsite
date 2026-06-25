import styles from "./PageLayout.module.css";

type Props = {
  hero: React.ReactNode;
  children: React.ReactNode;
};

export default function PageLayout({
  hero,
  children,
}: Props) {
  return (
    <main className={styles.page}>

      <section className={styles.hero}>
        {hero}
      </section>

      <section className={styles.content}>
        {children}
      </section>

    </main>
  );
}