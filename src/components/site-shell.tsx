import Image from "next/image";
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
      <Link className="brand header-brand" href="/">
        <Image
          className="header-brand-logo"
          src="/TGR_logo_v1.png"
          alt=""
          width={48}
          height={48}
        />
        <span>THE GOSPEL RHYTHM</span>
      </Link>
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="nav-button" href="/about">About</Link>
        <Link className="nav-button" href="/resources">Resources</Link>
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
