import PageHero from "@/components/PageHero/PageHero";
import PageLayout from "@/components/PageLayout/PageLayout";

export default function WorkPage() {
  return (
    <PageLayout
      hero={
        <PageHero
          section="WORK"
          title={`The project with you
goes here.`}
          description="Give us a brief."
        />
      }
    >
      <div
  style={{
    paddingTop: "12rem",
    fontFamily: "var(--font-mono)",
    fontSize: "2rem",
  }}
>
  <p>Stories.</p>
  <p>Ideas.</p>
  <p>Results.</p>
  <p>More to come.</p>
</div>
    </PageLayout>
  );
}