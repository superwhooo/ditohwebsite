import Navigation from "@/components/Navigation/Navigation";
import PageLayout from "@/components/PageLayout/PageLayout";
import PageCanvas from "@/components/PageCanvas/PageCanvas";

import PageHero from "@/components/PageHero/PageHero";

import Artwork from "@/components/Artwork/Artwork";
import ContactScene from "@/components/Artwork/Scenes/ContactScene";

import ContactBoard from "@/components/ContactBoard/ContactBoard";

export default function ContactPage() {
  return (
    <>
      <Navigation />

      <PageLayout>
        <PageCanvas
          artwork={
            <Artwork>
              <ContactScene />
            </Artwork>
          }
          hero={
            <PageHero
              label="CONTACT"
              title={`Let's build
something nice.`}
            >
              <p className="body">
                Whether you have an idea, a challenge, or just a question,
                we'd love to hear from you.
              </p>

              <p className="body">
                Good conversations usually become good collaborations.
              </p>
            </PageHero>
          }
          feature={<ContactBoard />}
        />
      </PageLayout>
    </>
  );
}