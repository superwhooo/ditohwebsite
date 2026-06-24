import NoticeBoard from "@/components/NoticeBoard/NoticeBoard";
import PageLayout from "@/components/PageLayout/PageLayout";
import PageHero from "@/components/PageHero/PageHero";

export default function AboutPage() {
  return (
    <PageLayout
      hero={
        <PageHero
          section="ABOUT"
          title={`Small team.
                  Big curiosity.`}
          description={`We come from different places.
                  Different disciplines.
                  Different obsessions.
                  But we see the world the same way.`}
        />
      }
    >
      <NoticeBoard />
    </PageLayout>
  );
}