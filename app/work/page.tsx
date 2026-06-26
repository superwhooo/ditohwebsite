import Navigation from "@/components/Navigation/Navigation";
import PageLayout from "@/components/PageLayout/PageLayout";
import PageCanvas from "@/components/PageCanvas/PageCanvas";

import PageHero from "@/components/PageHero/PageHero";

import Artwork from "@/components/Artwork/Artwork";
import WorkScene from "@/components/Artwork/Scenes/WorkScene";

export default function WorkPage() {
  return (
    <>
      <Navigation />

      <PageLayout>
        <PageCanvas
          artwork={
            <Artwork>
              <WorkScene />
            </Artwork>
          }
          hero={
            <PageHero
              label="WORK"
              title={`The project
with you
goes here.`}
            >
              <p className="body">
                Reserved for stories to come.
              </p>
            </PageHero>
          }
        />
      </PageLayout>
    </>
  );
}