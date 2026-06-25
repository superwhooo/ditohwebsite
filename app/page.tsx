import HomeLayout from "@/components/HomeLayout/HomeLayout";

import HomeHero from "@/components/HomeHero/HomeHero";
import StrangeForms from "@/components/StrangeForms/StrangeForms";
import CurrentBuildStatus from "@/components/CurrentBuildStatus/CurrentBuildStatus";
import HomeArtwork from "@/components/HomeArtwork/HomeArtwork";

export default function HomePage() {
  return (
    <HomeLayout
      left={
        <>
          <HomeHero />
          <StrangeForms />
          <CurrentBuildStatus />
        </>
      }
      right={<HomeArtwork />}
    />
  );
}