import styles from "./WorkScene.module.css";

export default function WorkScene() {
  return (
    <div className={styles.scene}>
      <div className={styles.wall} />
      <div className={styles.desk} />
    </div>
  );
}