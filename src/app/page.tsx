import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

const movements = [
  {
    number: "01",
    name: "God",
    question: "Who is God?",
    description:
      "The Creator and King of all things—holy, good, and rich in steadfast love.",
    scripture: "Exodus 34:6",
    id: "god",
    tone: "sage",
  },
  {
    number: "02",
    name: "Mankind",
    question: "Who are we?",
    description:
      "Made in God’s image for life with Him, yet separated from Him by sin.",
    scripture: "Romans 3:23",
    id: "mankind",
    tone: "paper",
  },
  {
    number: "03",
    name: "Christ",
    question: "What did God do?",
    description:
      "In Jesus, God came near: He lived without sin, died in our place, and rose again.",
    scripture: "1 Corinthians 15:3–4",
    id: "christ",
    tone: "rose",
  },
  {
    number: "04",
    name: "Response",
    question: "What is your response?",
    description:
      "Turn to Jesus, trust in Him, and receive the new life He freely gives.",
    scripture: "Romans 10:9",
    id: "response",
    tone: "paper",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            The story at the heart of everything
          </p>
          <h1>
            One story.
            <br />
            <span>Four movements.</span>
            <br />
            A life made new.
          </h1>
          <p className="hero-description">
            The gospel is the good news of who God is, what He has done for us
            in Jesus, and the invitation to follow Him.
          </p>
          <a className="button button-dark" href="#the-story">
            Explore the story <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="hero-art" aria-label="The four movements of the gospel">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="story-seal">
            <span className="seal-label">THE GOSPEL</span>
            <span className="seal-title">A story of</span>
            <span className="seal-title seal-title-italic">rescue &amp; renewal</span>
            <span className="seal-rule" />
            <span className="seal-parts">GOD · US · JESUS · NEW LIFE</span>
          </div>
          <span className="art-caption">THE GOOD NEWS, HELD TOGETHER</span>
          <span className="art-spark spark-one" aria-hidden="true">✳</span>
          <span className="art-spark spark-two" aria-hidden="true">✳</span>
        </div>

        <a className="scroll-cue" href="#the-story" aria-label="Scroll to the story">
          <span>Scroll to discover</span>
          <ArrowDown size={15} aria-hidden="true" />
        </a>
      </section>

      <section className="story-section" id="the-story">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              The gospel rhythm
            </p>
            <h2>Four questions.<br />One beautiful answer.</h2>
          </div>
          <p className="section-intro">
            Each part helps us see the next. Together, they tell the true story
            of God’s love and the hope we have in Christ.
          </p>
        </div>

        <div className="movement-grid">
          {movements.map((movement) => (
            <article
              className={`movement-card movement-${movement.tone}`}
              id={movement.id}
              key={movement.id}
            >
              <div className="card-topline">
                <span className="movement-number">{movement.number}</span>
                <span className="movement-name">{movement.name}</span>
              </div>
              <h3>{movement.question}</h3>
              <p>{movement.description}</p>
              <div className="card-bottom">
                <span>{movement.scripture}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="scripture-band">
        <span className="scripture-mark" aria-hidden="true">“</span>
        <blockquote>
          The Lord, the Lord, a God merciful and gracious, slow to anger, and
          abounding in steadfast love and faithfulness.
        </blockquote>
        <cite>Exodus 34:6</cite>
      </section>

      <section className="invitation">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-line" />
            There’s room for you in this story
          </p>
          <h2>Take a moment.<br />Consider the good news.</h2>
        </div>
        <Link className="button button-outline" href="/about">
          Get to know us <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
