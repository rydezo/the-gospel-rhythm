import Link from "next/link";
import { Crown, CircleHelp, Plus, UserRound } from "lucide-react";

function GospelMark() {
  return (
    <span className="gospel-mark" aria-hidden="true">
      <span><Crown size={12} strokeWidth={2.2} /></span>
      <span><UserRound size={12} strokeWidth={2.2} /></span>
      <span><Plus size={13} strokeWidth={2.5} /></span>
      <span><CircleHelp size={12} strokeWidth={2.2} /></span>
    </span>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="The Gospel Rhythm home">
        <GospelMark />
        <span>The Gospel Rhythm</span>
      </Link>
      <nav className="site-nav" aria-label="Main navigation">
        <Link href="/#the-story">The story</Link>
        <Link href="/about">About</Link>
        <Link className="nav-cta" href="/#response">
          Your response <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="brand footer-brand" href="/">
        <GospelMark />
        <span>The Gospel Rhythm</span>
      </Link>
      <p>One story. Four movements. A life made new.</p>
      <span className="footer-note">GOD · MANKIND · CHRIST · RESPONSE</span>
    </footer>
  );
}
