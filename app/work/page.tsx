import Navigation from "@/components/Navigation/Navigation";
import PageCanvas from "@/components/PageCanvas/PageCanvas";

import Artwork from "@/components/Artwork/Artwork";
import WorkScene from "@/components/Artwork/Scenes/WorkScene";

import PageHero from "@/components/PageHero/PageHero";

export default function WorkPage() {
  return (
    <>
      <Navigation />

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
    </>
  );
}