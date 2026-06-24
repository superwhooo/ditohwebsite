import ContactBoard from "@/components/ContactBoard/ContactBoard";
import PageHero from "@/components/PageHero/PageHero";
import PageLayout from "@/components/PageLayout/PageLayout";

export default function ContactPage() {
  return (
    <PageLayout
      hero={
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
      }
    >
      <ContactBoard />
    </PageLayout>
    
  );
}