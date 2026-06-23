import ContactBoard from "@/components/ContactBoard/ContactBoard";
import styles from "./Contact.module.css";

export default function ContactPage() {
  return (
    <main className="page">
      <section className="hero">

        <span className={styles.sectionLabel}>
          05 / CONTACT
        </span>

        <h1 className={styles.heroTitle}>
          Let's connect.
        </h1>

        <div className={styles.introCopy}>
  <p>
    We love talking,
    <br />
    but right now we're all ears.
    <br />
    and ideas.
    <br />
    and problems.
    <br />
    and possibilities.
  </p>

  <br />

  <p>
    Reach out,
    <br />
    we'd love to hear about
    <br />
    what you're working on.
  </p>

  <br />

  <p>
    Pick a line,
    <br />
    start the conversation.
  </p>
</div>

        <ContactBoard />

      </section>
    </main>
  );
}