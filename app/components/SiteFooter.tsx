import Link from "next/link";
import { emailHref, ministry, primaryNav } from "../data";
import { ArrowIcon, ThreadMark } from "./ThreadMark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-callout">
          <div>
            <p className="eyebrow eyebrow--light">You do not have to carry it alone</p>
            <h2>Let prayer be a place to begin.</h2>
          </div>
          <a className="button button--cream" href={emailHref("Prayer request")}>
            Ask for prayer <ArrowIcon />
          </a>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <ThreadMark className="footer-brand__mark" />
            <p className="footer-brand__name">{ministry.person}</p>
            <p>{ministry.name}</p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="footer-label">Explore</p>
            {primaryNav.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div>
            <p className="footer-label">Follow</p>
            <a href={ministry.links.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={ministry.links.facebook} target="_blank" rel="noreferrer">Facebook</a>
            <a href={ministry.links.youtube} target="_blank" rel="noreferrer">YouTube</a>
            <a href={ministry.links.hub} target="_blank" rel="noreferrer">All links</a>
          </div>

          <div>
            <p className="footer-label">Contact</p>
            <a className="footer-email" href={`mailto:${ministry.email}`}>{ministry.email}</a>
            <Link href="/stewardship">About this gift</Link>
            <Link href="/privacy">Privacy & care</Link>
          </div>
        </div>

        <div className="footer-legal">
          <p>Testimony is shared as Cynthia’s personal account and spiritual interpretation.</p>
          <p>© {new Date().getFullYear()} Cynthia Rotenberger. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
