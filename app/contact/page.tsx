import ContactBoard from "@/components/ContactBoard/ContactBoard";
import PageHero from "@/components/PageHero/PageHero";

export default function ContactPage() {
  return (
    <>
      <PageHero
        section="CONTACT"
        title={`Let's
                connect.`}
        description={`We love talking,
                    but right now we're all ears.
                    and ideas.
                    and problems.
                    and possibilities.

                    Reach out,
                    we'd love to hear about
                    what you're working on.
                    Pick a line,
                    start the conversation.`}
/>

      <ContactBoard />
    </>
  );
}