import { ReactNode } from "react";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  label: string;
  title: string;
  children?: ReactNode;
};

export default function PageHero({
  label,
  title,
  children,
}: PageHeroProps) {

  const lines = title.split("\n");

  return (
    <section className={styles.hero}>

      <p className="label">
        {label}
      </p>

      <h1 className="display-lg">
        {lines.map((line, index) => (
          <span key={index}>
            {line}
            {index < lines.length - 1 && <br />}
          </span>
        ))}
      </h1>

      {children && (
        <div className={styles.content}>
          {children}
        </div>
      )}

    </section>
  );
}