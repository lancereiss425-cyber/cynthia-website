import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { ArrowIcon, ThreadMark } from "../components/ThreadMark";
import { emailHref, ministry } from "../data";

export const metadata: Metadata = {
  title: "Connect",
  description:
    "Contact Cynthia Rotenberger for prayer, testimony, ministry, music, speaking or media conversations.",
};

const contactPaths = [
  {
    label: "Prayer",
    title: "Share a prayer request",
    copy: "You can write simply. Include only what feels safe to share and whether you would welcome a reply.",
    href: emailHref("Prayer request"),
  },
  {
    label: "Invitation",
    title: "Invite Cynthia",
    copy: "Describe your gathering, audience, location or format, proposed date and the kind of ministry you are seeking.",
    href: emailHref("Speaking or ministry invitation"),
  },
  {
    label: "Media",
    title: "Begin a creative conversation",
    copy: "For interviews, publishing, music, documentary or mission-aligned collaboration, share the project and next decision.",
    href: emailHref("Media or creative collaboration"),
  },
] as const;

const socials = [
  { label: "All current links", handle: "Linktree", href: ministry.links.hub },
  { label: "Facebook", handle: "Cynthia Rotenberger", href: ministry.links.facebook },
  { label: "Instagram", handle: "@cynthiadunamis", href: ministry.links.instagram },
  { label: "YouTube", handle: "@CynthiaRotenberger888", href: ministry.links.youtube },
  { label: "TikTok", handle: "@cynthiarotenberge8", href: ministry.links.tiktok },
  { label: "X", handle: "@Cynthia_E_R", href: ministry.links.x },
] as const;

export default function ConnectPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Connect with Cynthia"
        title="A real note is enough."
        intro="No polished language is required. Choose the path that best fits what you are carrying, and Cynthia can respond as her capacity allows."
        className="page-hero--connect"
      >
        <div className="direct-email">
          <span>Public ministry email</span>
          <a href={`mailto:${ministry.email}`}>{ministry.email}</a>
        </div>
      </PageHero>

      <section className="section contact-paths">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">What brings you here?</p>
              <h2>Choose a gentle next step.</h2>
            </div>
            <p>
              Each option opens your email app with a helpful subject line. This
              website does not store, collect or sell your information.
            </p>
          </div>
          <div className="contact-path-grid">
            {contactPaths.map((path, index) => (
              <a className="contact-path-card" href={path.href} key={path.label}>
                <span className="contact-path-card__number">0{index + 1}</span>
                <p className="contact-path-card__label">{path.label}</p>
                <h3>{path.title}</h3>
                <p>{path.copy}</p>
                <span className="contact-path-card__action">Open email <ArrowIcon /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="social-section">
        <div className="shell social-section__grid">
          <div>
            <p className="eyebrow eyebrow--light">Find Cynthia online</p>
            <h2>One voice, across several places.</h2>
            <p>
              The first link is Cynthia’s current self-curated hub. The individual
              profiles below are included for clarity and open in a new window.
            </p>
          </div>
          <div className="social-list">
            {socials.map((social) => (
              <a href={social.href} target="_blank" rel="noreferrer" key={social.href}>
                <span>{social.label}</span>
                <strong>{social.handle}</strong>
                <ArrowIcon />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section care-before-contact">
        <div className="shell care-before-contact__grid">
          <div className="care-before-contact__mark">
            <ThreadMark />
            <span>Before you write</span>
          </div>
          <div>
            <h2>Your safety matters more than an email.</h2>
            <p>
              This inbox is not an emergency, crisis, medical or counseling service.
              If you are in immediate danger or may harm yourself or someone else,
              contact emergency services or a qualified crisis resource where you
              live. Prayer can accompany appropriate professional help; it does not
              need to replace it.
            </p>
            <p>
              Please do not send medical records, legal files, financial details,
              passwords or other highly sensitive information by ordinary email.
            </p>
          </div>
        </div>
      </section>

      <section className="support-section">
        <div className="shell support-section__grid">
          <div>
            <p className="eyebrow">Support the work</p>
            <h2>Giving should be clear and free of pressure.</h2>
            <p>
              Cynthia currently shares a public PayPal link through her own online
              hub. It appears here away from the emotional center of the testimony.
              No claim of tax deductibility is made.
            </p>
          </div>
          <a className="button button--outline" href={ministry.paypal} target="_blank" rel="noreferrer">
            Open Cynthia’s PayPal <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="section connect-last">
        <div className="shell connect-last__inner">
          <p className="eyebrow">Still deciding?</p>
          <h2>Start with the story, then write when you are ready.</h2>
          <Link className="button button--ink" href="/story">
            Read Cynthia’s story <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
