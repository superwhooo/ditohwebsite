import Navigation from "@/components/Navigation/Navigation";
import PageCanvas from "@/components/PageCanvas/PageCanvas";

import Artwork from "@/components/Artwork/Artwork";
import HomeScene from "@/components/Artwork/Scenes/HomeScene";

import HomeHero from "@/components/HomeHero/HomeHero";

import StrangeForms from "@/components/StrangeForms/StrangeForms";
import CurrentBuildStatus from "@/components/CurrentBuildStatus/CurrentBuildStatus";

export default function HomePage() {
  return (
    <>
      <Navigation />

      <PageCanvas
        artwork={
          <Artwork>
            <HomeScene />
          </Artwork>
        }
        hero={<HomeHero />}
        feature={
          <>
            <StrangeForms />
            <CurrentBuildStatus />
          </>
        }
      />
    </>
  );
}