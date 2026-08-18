import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { ArrowIcon, ThreadMark } from "../components/ThreadMark";
import { emailHref } from "../data";

export const metadata: Metadata = {
  title: "Ministry",
  description:
    "Discover Bride of Christ Standing in the Gap Ministries: prayer, testimony, music and survivor-centered encouragement with Cynthia Rotenberger.",
};

const pillars = [
  {
    number: "01",
    title: "Intercession",
    phrase: "Standing where prayer is needed",
    copy: "Cynthia’s ministry begins in prayer—for people, prodigals, families, communities and nations. To stand in the gap is to remember someone before God with love, humility and persistence.",
  },
  {
    number: "02",
    title: "Testimony",
    phrase: "Telling the truth without turning pain into spectacle",
    copy: "Cynthia shares her story to point beyond survival toward Jesus. The aim is not fascination with an extraordinary event, but hope for people who wonder whether shame or grief has written the ending.",
  },
  {
    number: "03",
    title: "Music",
    phrase: "Making room to listen",
    copy: "At a piano, in a church, through a recording or inside a prison, music has been one way Cynthia prays and serves. Songs carry Scripture, longing and the invitation to return to love.",
  },
  {
    number: "04",
    title: "Encouragement",
    phrase: "Seeing people others overlook",
    copy: "Her public testimony describes years of serving survivors, grieving families and incarcerated people. The posture is simple: dignity first, presence before answers, and hope without pressure.",
  },
] as const;

export default function MinistryPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Bride of Christ Standing in the Gap Ministries"
        title="Love that remembers who is missing."
        intro="A ministry of prayer, testimony, music and compassionate presence—formed by Cynthia’s conviction that the love of Jesus moves toward people the world is tempted to pass by."
        className="page-hero--ministry"
      >
        <div className="page-hero__actions">
          <a className="button button--gold" href={emailHref("Prayer request")}>
            Ask for prayer <ArrowIcon />
          </a>
          <a className="button button--ghost" href={emailHref("Speaking or ministry invitation")}>
            Invite Cynthia
          </a>
        </div>
      </PageHero>

      <section className="section ministry-thesis">
        <div className="shell ministry-thesis__grid">
          <div className="ministry-thesis__mark" aria-hidden="true">
            <ThreadMark />
            <span>In the gap</span>
          </div>
          <div>
            <p className="eyebrow">The posture</p>
            <h2>Not above. Not outside. Alongside.</h2>
            <div className="prose prose--large">
              <p>
                To stand in the gap is to refuse indifference—to pray from a place
                of love, tell the truth without contempt and remain present when
                another person’s story is costly to hear.
              </p>
              <p>
                Cynthia’s witness carries spiritual urgency. It also carries a
                reminder: no one is a project, and no ministry moment is more
                important than the dignity of the person in front of you.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pillars-section">
        <div className="shell">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">How the ministry serves</p>
            <h2>Four expressions. One center.</h2>
          </div>
          <div className="pillar-list">
            {pillars.map((pillar) => (
              <article className="pillar-row" key={pillar.number}>
                <span className="pillar-row__number">{pillar.number}</span>
                <div>
                  <p className="pillar-row__phrase">{pillar.phrase}</p>
                  <h3>{pillar.title}</h3>
                </div>
                <p className="pillar-row__copy">{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ministry-history">
        <div className="shell ministry-history__grid">
          <div>
            <p className="eyebrow eyebrow--light">A ministry formed in real rooms</p>
            <h2>Shelters. Prisons. Churches. Conversations.</h2>
          </div>
          <div>
            <p>
              Cynthia’s public account describes ministry among abused women and
              children, grieving families, people in prison, church communities and
              media audiences. The settings change. The invitation remains: receive
              the love of Jesus, return to truth and let mercy move through you.
            </p>
            <p>
              Specific current programs, travel availability and safeguarding
              practices will be published only after Cynthia confirms them for the
              present season.
            </p>
          </div>
        </div>
      </section>

      <section className="section invitation-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Begin a conversation</p>
              <h2>Ways to invite the witness</h2>
            </div>
            <p>
              A thoughtful invitation includes who will be present, what you hope
              the gathering will hold, and how participants will be supported.
            </p>
          </div>
          <div className="invitation-grid">
            <article>
              <span>01</span>
              <h3>Testimony & conversation</h3>
              <p>A long-form interview, church conversation or survivor-sensitive gathering.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Prayer & intercession</h3>
              <p>A focused time of prayer for people, families, communities or nations.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Music & worship</h3>
              <p>An invitation involving Cynthia’s original music, piano and testimony.</p>
            </article>
            <article>
              <span>04</span>
              <h3>Media & collaboration</h3>
              <p>Podcast, documentary, publishing or other mission-aligned creative work.</p>
            </article>
          </div>
          <div className="invitation-cta">
            <a className="button button--ink" href={emailHref("Speaking or ministry invitation")}>
              Send an invitation <ArrowIcon />
            </a>
            <Link className="text-link" href="/watch">
              Watch recent conversations <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="care-covenant">
        <div className="shell care-covenant__grid">
          <div className="care-covenant__label">
            <ThreadMark />
            <span>A covenant of care</span>
          </div>
          <div>
            <h2>Prayer never requires pretending.</h2>
            <p>
              This website does not promise a particular outcome, diagnose
              people spiritually, or ask anyone to abandon medical, mental-health,
              legal or safety support. Forgiveness is never used to erase boundaries
              or excuse harm.
            </p>
            <p>
              Those commitments are part of honoring both faith and the person who
              has trusted us with their story.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
