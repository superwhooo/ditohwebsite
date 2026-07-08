import Image from "next/image";

import PageCanvas from "@/components/PageCanvas/PageCanvas";
import PageHero from "@/components/PageHero/PageHero";

import styles from "@/components/PageHero/PageHero.module.css";

export default function LandingPage() {
  return (
    <PageCanvas
      hero={
        <PageHero>
          <h1 className={`hero ${styles.title}`} 

          >
            {"Problems don't\nreveal solutions.\nConversations "}
            <span className="accent">do.</span>
          </h1>

          <div className={styles.copy} 
>
            <p className="lead">
              We begin curious.
            </p>

            <p className="body">
              {"Asking.\nListening.\nUnderstanding."}
            </p>

            <p className="body">
              {"And somewhere along the way,\nthe idea reveals itself."}
            </p>

            <p className="body">
              {"Sometimes quietly.\nSometimes loudly.\nSometimes disguised as"}
            </p>

            <h2 className={`keyword ${styles.keyword}`}>
              strategy.
            </h2>

            <div className={styles.footer} 
>              <h3 className="heading">
                Right now we're building:
              </h3>
              

              <ul className={styles.list}>
                <li className="body">our website</li>
                <li className="body">our internal systems</li>
                <li className="body">our client partnerships</li>
                <li className="body">this conversation.</li>
              </ul>
            </div>

<h2
  className={`keyword ${styles.keyword}`}
>              {"Whatever the project,\nthere's one thing we're fairly certain about."}
            </h2>

            <div className={styles.footer}>
              <p className="lead">
                Our work? We take seriously.
              </p>

              <p className="lead">
                Ourselves? Not so much.
              </p>
            </div>
          </div>
        </PageHero>
      }
      feature={
        <Image
          src="/assets/workbench.webp"
          alt="DITOH Workbench"
          width={2400}
          height={1600}
          priority
        />
      }
    />
  );
}