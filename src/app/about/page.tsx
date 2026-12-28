import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About — The Gospel Rhythm",
  description:
    "Learn the purpose, mission, and vision behind The Gospel Rhythm and its simple guide to the story of Jesus.",
};

const commitments = [
  {
    number: "01",
    title: "Purpose",
    text: "To make the good news of Jesus clear, beautiful, and close to everyday life.",
  },
  {
    number: "02",
    title: "Mission",
    text: "To help people see the gospel as one connected story—God, mankind, Christ, and our response—and find their place in it.",
  },
  {
    number: "03",
    title: "Vision",
    text: "A world where every person can encounter the hope of Jesus and live each day shaped by His grace.",
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          A little about us
        </p>
        <h1>
          Helping the good news
          <br />
          <span>find its rhythm in you.</span>
        </h1>
        <p className="about-lede">
          The Gospel Rhythm is a simple guide to the story that changes
          everything. We believe the gospel isn’t just where faith begins—it’s
          the steady beat of a life with Jesus.
        </p>
        <Link className="text-link" href="/">
          <ArrowLeft size={16} aria-hidden="true" /> Back to the story
        </Link>
      </section>

      <section className="commitments-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              Why we’re here
            </p>
            <h2>Rooted in good news.<br />Made for everyday life.</h2>
          </div>
          <p className="section-intro">
            Our purpose, mission, and vision all grow from one conviction: the
            story of Jesus is worth knowing, sharing, and living.
          </p>
        </div>

        <div className="commitment-list">
          {commitments.map((item) => (
            <article className="commitment" key={item.title}>
              <span className="movement-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <ArrowRight className="commitment-arrow" size={18} aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="about-end">
        <span className="about-end-mark" aria-hidden="true">✳</span>
        <p className="eyebrow">God · Mankind · Christ · Response</p>
        <h2>The story is good news.<br />And it’s for you.</h2>
        <Link className="button button-dark" href="/#the-story">
          Explore the four movements <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
