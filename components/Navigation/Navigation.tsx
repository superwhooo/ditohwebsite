import Link from "next/link";

import styles from "./Navigation.module.css";

export default function Navigation() {
  return (
    <nav className={`${styles.nav} container`}>  

<Link href="/" className={styles.logo}>
  <div className={styles.wordmark}>
    DIT<span>OH</span>
  </div>

  <div className={styles.subtitle}>
    Creative Labs Pvt Ltd
  </div>
</Link>

      <div className={styles.links}>
        <Link href="/services">Services</Link>
        <Link href="/work">Work</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/playground">Playground</Link>
      </div>
    </nav>
  );
}