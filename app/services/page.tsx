import PageCanvas from "@/components/PageCanvas/PageCanvas";
import PageHero from "@/components/PageHero/PageHero";
import ToolGrid from "@/components/ToolGrid/ToolGrid";

export default function ServicesPage() {
  return (
    <PageCanvas
      hero={
        <PageHero
          section="SERVICES"
          title={`Our tools.
Your advantage.`}
          description={`Different tools.
Different minds.`}
        />
      }
      feature={<ToolGrid />}
    />
  );
}