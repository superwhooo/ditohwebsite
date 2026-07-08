import { ReactNode } from "react";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  children: ReactNode;
};

export default function PageHero({ children }: PageHeroProps) {
  return (
    <aside className={styles.hero}>
      {children}
    </aside>
  );
}