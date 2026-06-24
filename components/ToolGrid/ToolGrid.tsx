import styles from "./ToolGrid.module.css";

const tools = [
  {
    title: "Design",
    description: "Interfaces. Experiences. Systems.",
    detail: "Good design disappears.",
  },

  {
    title: "Writing",
    description: "Words. Stories. Meaning.",
    detail: "Meaning first.",
  },
  
  {
    title: "Photography",
    description: "People. Products. Places.",
    detail: "We photograph what matters.",
  },
  
  {
    title: "Film",
    description: "Stories. Motion. Atmosphere",
    detail: "Sometimes a frame says more",
  }
    ,
    
    {
      title: "Branding",
      description: "Identity Voice Presence",
      detail: "Recognisable by design",
    }
    ,
    {
      title: "Advertising",
      description: "Ideas. Campaigns. Impact.",
      detail: "Attention is earned.",
    },
    {
      title: "Animation",
      description: "ovement. Charachters. Worlds.",
      detail: "Bringing ideas to life.",
    },

    {
      title: "Products",
      description: "Physical. Digital. Functional.",
      detail: "Useful is beautiful",
    },
    
    {
      title: "Research",
      description: "Observe. Question. Understand.",
      detail: "Our favourite tool.",
    },
    
    {
      title: "Technology",
      description: "Prototypes. Systems. Experiments.",
      detail: "Ideas deserve reality.",
    },
    
    {
      title: "UI/UX",
      description: "Usable. Intuitive. Human.",
      detail: "Clarity over complexity.",
    },

    {
      title: "Strategy",
      description: "Direction. Positioning. Decisions.",
      detail: "Think before making.",
    },];

export default function ToolGrid() {
  return (
    <section className={styles.gridSection}>
      <div className={styles.grid}>
      {tools.map((tool) => (
  <div key={tool.title} className={styles.card}>
    <div className={styles.cardContent}>
      <span className={styles.title}>
        {tool.title}
      </span>

      <div className={styles.reveal}>
        <p>{tool.description}</p>
        <p>{tool.detail}</p>
      </div>
    </div>
  </div>
))}
      </div>
    </section>
  );
}