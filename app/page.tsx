import HomeHero from "@/components/HomeHero/HomeHero";
import StrangeForms from "@/components/StrangeForms/StrangeForms";
import CurrentBuildStatus from "@/components/CurrentBuildStatus/CurrentBuildStatus";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StrangeForms />
      <CurrentBuildStatus />
    </>
  );
}