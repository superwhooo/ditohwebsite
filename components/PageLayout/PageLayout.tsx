import styles from "./PageLayout.module.css";

type PageLayoutProps = {
  hero: React.ReactNode;
  children: React.ReactNode;
};

export default function PageLayout({
  hero,
  children,
}: PageLayoutProps) {
  return (
    <main className={styles.layout}>
      <aside className={styles.heroColumn}>
        {hero}
      </aside>

      <section className={styles.contentColumn}>
        {children}
      </section>
    </main>
  );
}