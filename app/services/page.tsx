import PageHero from "@/components/PageHero/PageHero";
import ToolGrid from "@/components/ToolGrid/ToolGrid";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        section="SERVICES"
        title={`Our tools.
                Your advantage.`}
        description={`Different tools.
                Different minds.
                One objective—
                Build what matters.`}
/>

      <ToolGrid />
    </>
  );
}