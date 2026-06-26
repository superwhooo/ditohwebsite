import Navigation from "@/components/Navigation/Navigation";
import PageLayout from "@/components/PageLayout/PageLayout";
import PageCanvas from "@/components/PageCanvas/PageCanvas";

import Artwork from "@/components/Artwork/Artwork";
import ServicesScene from "@/components/Artwork/Scenes/ServicesScene";

import PageHero from "@/components/PageHero/PageHero";

import ToolGrid from "@/components/ToolGrid/ToolGrid";

export default function ServicesPage() {
  return (
    <>
      <Navigation />

      <PageLayout>
        <PageCanvas
          artwork={
            <Artwork>
              <ServicesScene />
            </Artwork>
          }
          hero={
            <PageHero
              label="SERVICES"
              title={`Our tools.
Your advantage.`}
            >
              <p className="body">
                Different tools.
              </p>

              <p className="body">
                Different minds.
              </p>

              <p className="body">
                One objective.
              </p>

              <p className="body">
                Build what matters.
              </p>
            </PageHero>
          }
          feature={<ToolGrid />}
        />
      </PageLayout>
    </>
  );
}