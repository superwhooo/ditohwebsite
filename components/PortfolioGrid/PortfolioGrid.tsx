import styles from "./PortfolioGrid.module.css";

const projects = [
  {
    title: "BOOP™",
    category: "Human Safety",
  },
  {
    title: "City of Hearts",
    category: "Brand System",
  },
  {
    title: "WardMitra",
    category: "Public Service",
  },
  {
    title: "M8",
    category: "Mobility",
  },
];

export default function PortfolioGrid() {
  return (
    <section className={styles.grid}>
      {projects.map((project) => (
        <article
          key={project.title}
          className={styles.card}
        >
          <span className="label">
            {project.category}
          </span>

          <h3 className="heading-sm">
            {project.title}
          </h3>

          <p className="body-sm">
            Your project goes here.
          </p>
        </article>
      ))}
    </section>
  );
}