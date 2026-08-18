import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { ArrowIcon, ThreadMark } from "../components/ThreadMark";
import { emailHref } from "../data";

export const metadata: Metadata = {
  title: "About This Gift",
  description:
    "The care, research and stewardship safeguards behind this website gift for Cynthia Rotenberger.",
  robots: { index: false, follow: false },
};

const launchChecks = [
  "Cynthia reviews every biographical, spiritual and medical statement",
  "Cynthia approves the ministry name, present-season offerings and doctrine",
  "Cynthia chooses the canonical social profiles and contact workflow",
  "Cynthia approves music credits, artwork rights and any future photographs",
  "Cynthia controls the domain, inbox, hosting and any financial links",
  "Prayer, privacy, safeguarding and accessibility language receive final review",
] as const;

const domains = [
  {
    name: "CynthiaRotenberger.com",
    status: "No active registry record at research cutoff",
    note: "Recommended canonical home: personal, durable and broad enough for testimony, ministry, art and music.",
    recommended: true,
  },
  {
    name: "ToHeavenAndBack888.com",
    status: "No active registry record at research cutoff",
    note: "A strong testimony-focused redirect that mirrors the current public email.",
    recommended: false,
  },
  {
    name: "CynthiaToHeavenAndBack.com",
    status: "No active registry record at research cutoff",
    note: "A clear secondary address without relying on digits.",
    recommended: false,
  },
  {
    name: "Kairos888Maranatha.com",
    status: "No active registry record at research cutoff",
    note: "Useful only if the music project becomes a distinct destination.",
    recommended: false,
  },
] as const;

export default function StewardshipPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="A gift for Cynthia"
        title="Built to serve the calling—not own it."
        intro="This website was created with deep affection and deep restraint: to remind Cynthia she is loved, give her story a worthy home, and leave every lasting decision in her hands."
        className="page-hero--stewardship"
      />

      <section className="section gift-letter">
        <div className="shell gift-letter__grid">
          <div className="gift-letter__mark">
            <ThreadMark />
            <span>For Cynthia</span>
          </div>
          <div className="gift-letter__copy">
            <p className="eyebrow">The heart behind the work</p>
            <h2>You have spent years pouring out. This is a place made to pour back in.</h2>
            <p className="gift-letter__lead">
              The site is designed as a house of witness: quiet enough to hold grief,
              clear enough to carry truth, and warm enough to remind the woman behind
              the testimony that she is loved before she produces anything at all.
            </p>
            <p>
              The golden thread appears from page to page because love is the thread
              Cynthia traces through her life. The movement from midnight indigo into
              warm dawn holds the shape of the testimony without pretending to depict
              heaven, Jesus, the collision or any person’s likeness.
            </p>
          </div>
        </div>
      </section>

      <section className="former-site-section">
        <div className="shell former-site-section__grid">
          <div>
            <p className="eyebrow eyebrow--light">What the research recovered</p>
            <h2>The earlier ministry site was real—and worth honoring carefully.</h2>
          </div>
          <div>
            <p>
              Archived captures show <strong>cynthia-lance.org</strong> carrying
              Cynthia and Lance’s ministry from 2010 through 2015, including testimony,
              music, videos, encouragement, artwork and ministry information.
            </p>
            <p>
              A 2017 capture shows unrelated content on the domain. That confirms the
              former ministry site was no longer in Cynthia’s hands; it does not prove
              who changed it or why. This website therefore honors Cynthia’s account
              without publishing an unverified accusation.
            </p>
          </div>
        </div>
      </section>

      <section className="section domain-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Domain research · August 11, 2026</p>
              <h2>A home she can truly own</h2>
            </div>
            <p>
              Registry checks are a moment-in-time signal, not a purchase guarantee.
              A registrar must still confirm availability, price and reservation status.
            </p>
          </div>
          <div className="domain-list">
            {domains.map((domain) => (
              <article className={domain.recommended ? "domain-row domain-row--recommended" : "domain-row"} key={domain.name}>
                <div>
                  {domain.recommended ? <span className="domain-row__badge">Recommended</span> : null}
                  <h3>{domain.name}</h3>
                  <p className="domain-row__status">{domain.status}</p>
                </div>
                <p>{domain.note}</p>
              </article>
            ))}
          </div>
          <p className="domain-footnote">
            <strong>Already registered:</strong> ToHeavenAndBack.com. Do not assume it
            is for sale. No domain should be purchased or registered in Cynthia’s
            identity without her explicit consent and account control.
          </p>
        </div>
      </section>

      <section className="launch-section">
        <div className="shell launch-section__grid">
          <div>
            <p className="eyebrow eyebrow--light">Stewarding what comes next</p>
            <h2>Cynthia’s voice and ownership come first.</h2>
            <p>
              A website becomes truly useful when its words, accounts and future are
              held by the person whose story and calling it serves.
            </p>
          </div>
          <ol className="launch-checklist">
            {launchChecks.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section gift-close">
        <div className="shell gift-close__inner">
          <ThreadMark />
          <p className="eyebrow">Nothing to prove</p>
          <h2>Cynthia, the site is a tool. You are the gift.</h2>
          <p>
            Keep what serves the message. Change what does not sound like you. Let
            the site become quieter, simpler or larger as the present season requires.
            Its purpose is to carry weight—not add weight to you.
          </p>
          <div className="button-row">
            <a className="button button--ink" href={emailHref("Website feedback")}>
              Share feedback <ArrowIcon />
            </a>
            <Link className="button button--outline" href="/">
              Return home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
