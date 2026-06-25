import PageCanvas from "@/components/PageCanvas/PageCanvas";
import PageHero from "@/components/PageHero/PageHero";
import ContactBoard from "@/components/ContactBoard/ContactBoard";

export default function ContactPage() {
  return (
    <PageCanvas
      hero={
        <PageHero
          section="CONTACT"
          title={`Let's build
something nice.`}
          description=""
        />
      }
      feature={<ContactBoard />}
    />
  );
}