import PageHero from "@/components/PageHero/PageHero";
import PageLayout from "@/components/PageLayout/PageLayout";
import ToolGrid from "@/components/ToolGrid/ToolGrid";

export default function ServicesPage() {
  return (
    <PageLayout
      hero={
        <PageHero
        section="SERVICES"
        title={`Our tools.
                Your advantage.`}
        description={`Different tools.
                Different minds.
                One objective—
                Build what matters.`}
/>
      }
    >
      <ToolGrid />
    </PageLayout>
  );
}