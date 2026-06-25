import styles from "./HomeLayout.module.css";

type HomeLayoutProps = {
  left: React.ReactNode;
  right: React.ReactNode;
};

export default function HomeLayout({
  left,
  right,
}: HomeLayoutProps) {
  return (
    <main className={styles.wrapper}>
      <section className={styles.left}>
        {left}
      </section>

      <section className={styles.right}>
        {right}
      </section>
    </main>
  );
}