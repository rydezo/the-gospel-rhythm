import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Compass, MessageCircle, Route } from "lucide-react";

export const metadata: Metadata = {
  title: "Resources — The Gospel Rhythm",
  description:
    "Scripture reading ideas, reflection prompts, and simple ways to keep exploring the gospel.",
};

const resources = [
  {
    number: "01",
    title: "Read the story of Jesus",
    description:
      "Start with the Gospel of Mark. Read a chapter at a time and notice what Jesus says, what He does, and how people respond to Him.",
    detail: "A simple place to begin",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Follow the four questions",
    description:
      "Use the four gospel questions as a guide for reading any passage: What does this show about God, us, Jesus, and the life He invites us into?",
    detail: "A repeatable study rhythm",
    icon: Compass,
  },
  {
    number: "03",
    title: "Talk it through",
    description:
      "Read the six movements with a friend or group. Make room for honest questions, listen well, and let the Bible guide the conversation.",
    detail: "For conversation together",
    icon: MessageCircle,
  },
  {
    number: "04",
    title: "Keep the whole story in view",
    description:
      "Explore creation, our need, the cross, the resurrection, and the invitation to trust Jesus through passages across the Bible.",
    detail: "A path through Scripture",
    icon: Route,
  },
];

const passages = [
  { reference: "Genesis 1:1–31", topic: "God creates and gives life" },
  { reference: "Romans 3:21–26", topic: "God's rescue through Jesus" },
  { reference: "Luke 24:1–12", topic: "The empty tomb" },
  { reference: "Ephesians 2:1–10", topic: "Grace and new life" },
];

export default function ResourcesPage() {
  return (
    <main className="resources-page">
      <section className="about-hero resources-hero">
        <p className="eyebrow">
          <span className="eyebrow-line" />
          Keep exploring
        </p>
        <h1>
          A story to read,
          <br />
          <span>reflect on, and share.</span>
        </h1>
        <p className="about-lede">
          A few simple starting points for discovering the gospel in Scripture
          and bringing its good news into everyday conversations.
        </p>
        <Link className="text-link" href="/">
          <ArrowLeft size={16} aria-hidden="true" /> Back to the story
        </Link>
      </section>

      <section className="resources-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              Ways to go deeper
            </p>
            <h2>Start where you are.</h2>
          </div>
          <p className="section-intro">
            You do not need to have everything figured out. Begin with a
            question, a passage, or a conversation.
          </p>
        </div>

        <div className="resource-grid">
          {resources.map((resource) => {
            const Icon = resource.icon;

            return (
              <article className="resource-card" key={resource.number}>
                <div className="resource-card-top">
                  <span className="movement-number">{resource.number}</span>
                  <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <p className="resource-detail">{resource.detail}</p>
                <h3>{resource.title}</h3>
                <p className="resource-description">{resource.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="passages-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              Open the Bible
            </p>
            <h2>A few places to begin.</h2>
          </div>
          <p className="section-intro">
            Read each passage slowly. Ask what it shows you about God and the
            hope He gives in Jesus.
          </p>
        </div>

        <ul className="passage-list">
          {passages.map((passage) => (
            <li key={passage.reference}>
              <span className="passage-reference">{passage.reference}</span>
              <span>{passage.topic}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </li>
          ))}
        </ul>
      </section>

      <section className="about-end">
        <span className="about-end-mark" aria-hidden="true">✳</span>
        <p className="eyebrow">God · Mankind · Christ · Response</p>
        <h2>Keep returning to the good news.</h2>
        <Link className="button button-dark" href="/#the-story">
          Revisit the story <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
