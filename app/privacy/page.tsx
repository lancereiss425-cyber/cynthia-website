import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { ministry } from "../data";

export const metadata: Metadata = {
  title: "Privacy & Care",
  description:
    "Privacy, accessibility, safeguarding and external-service disclosures for Cynthia Rotenberger’s website.",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Privacy & care"
        title="Clarity is part of hospitality."
        intro="This website is intentionally light: no account, no mailing-list form, no advertising tracker and no hidden request for personal information."
        className="page-hero--stewardship"
      />

      <section className="section policy-section">
        <div className="shell policy-grid">
          <aside>
            <p className="eyebrow">Privacy snapshot</p>
            <p>No forms or advertising trackers</p>
            <p>Last reviewed: August 11, 2026</p>
          </aside>
          <div className="policy-copy">
            <section>
              <h2>What this website collects</h2>
              <p>
                The website itself does not provide an account, contact-form database,
                newsletter signup, comments area, advertising system or analytics
                dashboard. It therefore does not intentionally collect information you
                type into the site.
              </p>
              <p>
                As with any hosted website, the hosting provider may process ordinary
                technical request data needed for security and delivery. Before connecting
                a permanent domain or enabling new services, the host’s current terms and
                this policy should be reviewed under Cynthia’s control.
              </p>
            </section>

            <section>
              <h2>Email and prayer requests</h2>
              <p>
                “Ask for prayer” and other contact actions open your own email application
                and address a message to <a href={`mailto:${ministry.email}`}>{ministry.email}</a>.
                The website does not receive or store that message. Your email provider
                and Cynthia’s Gmail account will process it under their own terms.
              </p>
              <p>
                Do not send passwords, medical records, legal files, payment details or
                other highly sensitive information through ordinary email.
              </p>
            </section>

            <section>
              <h2>Video, music, social and giving links</h2>
              <p>
                The featured interview uses YouTube’s privacy-enhanced embed. Playing it
                or following a link to YouTube, Apple Music, Spotify, Facebook, Instagram,
                TikTok, X, Linktree or PayPal moves you into that provider’s service, where
                its privacy and cookie practices apply. External links are clearly labeled.
              </p>
            </section>

            <section>
              <h2>Accessibility</h2>
              <p>
                The website uses semantic headings and landmarks, a skip link, visible
                keyboard focus, high-contrast text, reduced-motion support, descriptive
                image alternatives and minimum 44-pixel interaction targets. If something
                prevents you from accessing the message, email Cynthia with the page and
                format you need.
              </p>
            </section>

            <section>
              <h2>Prayer, safety and scope</h2>
              <p>
                The website and ministry inbox are not emergency, crisis, medical,
                mental-health, legal or counseling services. Prayer can accompany qualified
                care; it need not replace it. If you are in immediate danger, contact
                emergency services or a qualified crisis resource where you live.
              </p>
            </section>

            <section>
              <h2>Future changes</h2>
              <p>
                Any future form, analytics tool, mailing list or payment system should be
                evaluated under Cynthia’s control. This page should be updated before any
                of those features are added.
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
