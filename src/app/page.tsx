import type { Metadata } from "next";
import { ArrowDown, ArrowRight } from "lucide-react";
import { RotatingWord } from "@/components/rotating-word";

export const metadata: Metadata = {
  title: "The Gospel Rhythm — What is the Gospel?",
  description:
    "",
};

const journey = [
  {
    number: "01",
    component: "God",
    title: "Who is God?",
    description:
      "The Bible’s story starts with God, the Maker and rightful King of everything. He creates with wisdom and purpose, sustains what He has made, and rules with perfect goodness. He is holy—not distant, but generous in love and faithful to His promises. God made people in His image to know Him, reflect His character, and care for His world. Our lives are gifts from Him, and the world belongs to Him. This is where the gospel begins: with a good God who made us for life with Him.",
    scripture: "Genesis 1:1, 26–28 · Psalm 24:1 · Psalm 103:8",
    takeaway: "God is the good Creator and rightful King.",
    id: "God",
  },
  {
    number: "02",
    component: "Mankind",
    title: "Who are we?",
    description:
      "People were made in God’s image for friendship with Him, yet we chose to live as if we knew better. The Bible calls this sin: turning away from God’s rule to make ourselves the center. It is more than mistakes; it breaks trust with God and harms neighbors, communities, and creation. None of us is untouched—we all fall short. We cannot repair this separation by good intentions or effort. We need God to bring us back.",
    scripture: "Genesis 3:1–13 · Romans 3:23 · Isaiah 53:6",
    takeaway: "We are made for God, but we have all turned away.",
    id: "mankind",
  },
  {
    number: "03",
    component: "Christ",
    title: "What did God do?",
    description:
      "God’s answer was not to abandon the world but to come near. Jesus, God’s Son, entered our human story. He lived in faithful obedience where we have turned away, then willingly gave His life on the cross, bearing the judgment sin deserves. His death displays both God’s justice and His love: forgiveness is costly, and God Himself makes a way for us. On the third day, God raised Jesus bodily from the dead. Christ is alive, reigning, and able to bring us back to God.",
    scripture: "Romans 5:8 · 1 Peter 2:24 · 1 Corinthians 15:3–4",
    takeaway: "Jesus died and rose to rescue and restore.",
    id: "christ",
  },
  {
    number: "04",
    component: "Response",
    title: "What is your response?",
    description:
      "Jesus’ good news invites a real response. God calls us to turn from self-rule and trust Jesus: to depend on His death and resurrection rather than trying to earn our way back. Everyone who comes to Him receives forgiveness and peace with God as a gift, not as a reward. Following Jesus begins a new life shaped by His Spirit—learning His way, loving our neighbors, and belonging to His people. We can come honestly, with questions and need, and ask God for help to trust and follow Him.",
    scripture: "Mark 1:15 · Romans 10:9–13 · Ephesians 2:8–10",
    takeaway: "Trust Jesus, receive His grace, and follow Him.",
    id: "response",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <h1>
            The story that changes
            <br />
            <span>everything.</span>
          </h1>
          <a className="button button-dark" href="#the-story">
            What is the Gospel? <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="hero-art" aria-label="A visual emblem of the gospel story">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="story-seal">
            <span className="seal-title">Find a Rhythm of</span>
            <RotatingWord />
          </div>

          <div className="orbiting-path" aria-hidden="true">
            <span className="orbiting-figure"></span>
          </div>
        </div>
      </section>

      <section className="story-section" id="the-story">
        <div className="journey-list">
          {journey.map((step, index) => {
            const nextStep = journey[index + 1];
            const nextTarget = nextStep?.id ?? "invitation";

            return (
              <article className="journey-step" id={step.id} key={step.id}>
                <div className="journey-marker">
                  <span className="journey-number">{step.number}</span>
                  <span className="journey-component">{step.component}</span>
                </div>
                <div className="journey-copy">
                  <h3>{step.title}</h3>
                  <p className="journey-description">{step.description}</p>
                </div>
                <aside className="journey-takeaway">
                  <p className="eyebrow">
                    <span className="eyebrow-line" />
                    Remember
                  </p>
                  <p>{step.takeaway}</p>
                  <span className="journey-scripture">{step.scripture}</span>
                </aside>
                <a
                  className="journey-next"
                  href={`#${nextTarget}`}
                  aria-label={
                    nextStep
                      ? `Continue to ${nextStep.component}`
                      : "Continue to explore more"
                  }
                >
                  <ArrowDown size={22} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="invitation" id="invitation">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            God · Mankind · Christ · Response
          </p>
          <h2>The story is good news.<br />And it’s for you.</h2>
        </div>
        <a className="text-link" href="/resources">
          Keep exploring <ArrowRight size={16} aria-hidden="true" />
        </a>
      </section>
    </main>
  );
}
