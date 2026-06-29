import Navigation from "@/components/Navigation/Navigation";
import PageCanvas from "@/components/PageCanvas/PageCanvas";

import Artwork from "@/components/Artwork/Artwork";
import AboutScene from "@/components/Artwork/Scenes/AboutScene";

import PageHero from "@/components/PageHero/PageHero";

import NoticeBoard from "@/components/NoticeBoard/NoticeBoard";

export default function AboutPage() {
  return (
    <>
      <Navigation />

      <PageCanvas
        artwork={
          <Artwork>
            <AboutScene />
          </Artwork>
        }
        hero={
          <PageHero
            label="ABOUT"
            title={`Curiosity,
properly
applied.`}
          >
            <p className="body">
              We believe great work begins with asking better questions.
            </p>

            <p className="body">
              Curiosity isn't a phase of the process.
            </p>

            <p className="body">
              It is the process.
            </p>
          </PageHero>
        }
        feature={<NoticeBoard />}
      />
    </>
  );
}