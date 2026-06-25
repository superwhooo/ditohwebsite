import PageCanvas from "@/components/PageCanvas/PageCanvas";
import PageHero from "@/components/PageHero/PageHero";
import NoticeBoard from "@/components/NoticeBoard/NoticeBoard";

export default function AboutPage() {
  return (
    <PageCanvas
      hero={
        <PageHero
          section="ABOUT"
          title={`Curiosity,
properly applied.`}
          description=""
        />
      }
      feature={<NoticeBoard />}
    />
  );
}