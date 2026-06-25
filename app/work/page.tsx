import PageCanvas from "@/components/PageCanvas/PageCanvas";
import PageHero from "@/components/PageHero/PageHero";

export default function WorkPage() {
  return (
    <PageCanvas
      hero={
        <PageHero
          section="WORK"
          title={`The project with you
goes here.`}
          description=""
        />
      }
    />
  );
}