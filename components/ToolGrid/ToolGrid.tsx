import styles from "./ToolGrid.module.css";

const tools = [
    "Design",
    "Writing",
    "Photography",
    "Film",
    
    "Branding",
    "Advertising",
    "Animation",
    "Products",
    
    "Research",
    "Technology",
    "UI/UX",
    "Strategy",
];

export default function ToolGrid() {
  return (
    <section className={styles.gridSection}>
      <div className={styles.grid}>
        {tools.map((tool) => (
          <div key={tool} className={styles.card}>
            <span>{tool}</span>
          </div>
        ))}
      </div>
    </section>
  );
}