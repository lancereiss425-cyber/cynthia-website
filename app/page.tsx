/* eslint-disable @next/next/no-img-element -- Precompressed local WebP assets use explicit dimensions and no runtime optimizer. */
import Link from "next/link";
import { ArrowIcon, ThreadMark } from "./components/ThreadMark";
import { emailHref, ministry } from "./data";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: ministry.person,
  email: `mailto:${ministry.email}`,
  jobTitle: "Founder, Bride of Christ Standing in the Gap Ministries",
  sameAs: [
    ministry.links.hub,
    ministry.links.facebook,
    ministry.links.instagram,
    ministry.links.tiktok,
    ministry.links.x,
    ministry.links.youtube,
    ministry.links.rumble,
    ministry.links.appleMusic,
    ministry.links.spotify,
  ],
};

export default function Home() {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="home-hero">
        <div className="home-hero__art" aria-hidden="true">
          <img
            src="/images/cynthia-hero.webp"
            width="1672"
            height="941"
            alt=""
            fetchPriority="high"
          />
        </div>
        <div className="shell home-hero__inner">
          <div className="home-hero__copy">
            <p className="eyebrow eyebrow--light">A life carried by grace</p>
            <h1>
              <span>Held by love.</span>
              <span>Restored in truth.</span>
              <span><em>Sent back to love.</em></span>
            </h1>
            <p className="home-hero__intro">
              Cynthia Rotenberger shares a deeply personal testimony of trauma,
              loss, restoration and the love of Jesus that, she says, has held
              her through it all.
            </p>
            <div className="button-row">
              <Link className="button button--gold" href="/story">
                Hear Cynthia’s story <ArrowIcon />
              </Link>
              <a className="button button--ghost" href={emailHref("Prayer request")}>
                Ask for prayer
              </a>
            </div>
          </div>
          <p className="home-hero__caption">
            <span aria-hidden="true">01</span>
            Symbolic, AI-created artwork · a golden thread moving from darkness into dawn
          </p>
        </div>
      </section>

      <section className="movement-bar" aria-label="The heart of the story">
        <div className="shell movement-bar__inner">
          <p>One witness</p>
          <span aria-hidden="true" />
          <p>Three movements</p>
          <div className="movement-bar__words">
            <strong>Held</strong>
            <strong>Restored</strong>
            <strong>Sent</strong>
          </div>
        </div>
      </section>

      <section className="section welcome-section">
        <div className="shell welcome-grid">
          <div>
            <p className="eyebrow">Welcome, beloved</p>
            <h2>You are more than what happened to you.</h2>
          </div>
          <div className="prose prose--large">
            <p>
              At the center of Cynthia’s story is not a collision, an extraordinary
              experience or even survival. It is a Person: Jesus—and the conviction
              that no wound, accusation or season of grief gets the final word over
              who you are.
            </p>
            <p>
              This is a place for the weary, the grieving, the spiritually curious
              and anyone learning to receive love again. Come without pretending.
              Linger without pressure.
            </p>
            <Link className="text-link" href="/ministry">
              Discover the heart of the ministry <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section journey-section">
        <div className="shell">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">The thread running through it all</p>
            <h2>A story in three movements</h2>
          </div>
          <div className="journey-grid">
            <article className="journey-card">
              <span className="journey-card__number">01</span>
              <ThreadMark className="journey-card__mark" />
              <h3>Held by love</h3>
              <p>
                Cynthia recalls experiencing God’s protective presence from her
                earliest childhood—love arriving before she had language for it.
              </p>
            </article>
            <article className="journey-card journey-card--plum">
              <span className="journey-card__number">02</span>
              <ThreadMark className="journey-card__mark" />
              <h3>Restored in truth</h3>
              <p>
                In her account of heaven, accusation gave way to a word that became
                central to her healing: “Not guilty.”
              </p>
            </article>
            <article className="journey-card journey-card--gold">
              <span className="journey-card__number">03</span>
              <ThreadMark className="journey-card__mark" />
              <h3>Sent back to love</h3>
              <p>
                Prayer, music, testimony and compassion became ways of carrying the
                love she received toward people who feel forgotten.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="story-feature">
        <div className="shell story-feature__grid">
          <div className="story-feature__quote">
            <span className="quote-mark" aria-hidden="true">“</span>
            <blockquote>
              <p>You and your kingdom. Not guilty.</p>
              <footer>
                — Words Cynthia says Jesus spoke over the accusations she heard
              </footer>
            </blockquote>
          </div>
          <div className="story-feature__copy">
            <p className="eyebrow eyebrow--light">The testimony</p>
            <h2>When shame said one thing, love spoke another.</h2>
            <p>
              A devastating collision took Cynthia’s husband, Terry, and left her
              with life-threatening injuries. Cynthia recounts leaving her body,
              encountering Jesus and being shown moments of her life through the
              clarity of holy love.
            </p>
            <p>
              Her telling is tender and urgent: forgiveness is possible, identity
              can be restored and love is worth pursuing as a life’s great quest.
            </p>
            <Link className="button button--cream" href="/story">
              Read the story with care <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section music-feature">
        <div className="shell music-feature__grid">
          <figure className="music-feature__image">
            <img
              src="/images/cynthia-music.webp"
              alt="Symbolic AI-created artwork of a worn grand piano, cream manuscript paper and a slender golden thread"
              width="1536"
              height="1024"
              loading="lazy"
            />
            <figcaption>Original symbolic artwork · music offered back to the Giver</figcaption>
          </figure>
          <div className="music-feature__copy">
            <p className="eyebrow">Music as offering</p>
            <h2>Before there was a platform, there was a piano.</h2>
            <p className="lead">
              Cynthia remembers playing hymns by ear as a child—hours at the keys,
              simply playing to the Lord. Music remains part of how she prays,
              remembers and serves.
            </p>
            <div className="release-card">
              <p className="release-card__label">Listen to the 2013 release</p>
              <p className="release-card__title">For Such a Time as This</p>
              <div className="button-row button-row--dark">
                <a className="text-link" href={ministry.links.appleMusic} target="_blank" rel="noreferrer">
                  Apple Music <ArrowIcon />
                </a>
                <a className="text-link" href={ministry.links.spotify} target="_blank" rel="noreferrer">
                  Spotify <ArrowIcon />
                </a>
              </div>
            </div>
            <Link className="button button--ink" href="/music">
              Explore the music <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section ways-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Ways to meet the message</p>
              <h2>Come as you are.</h2>
            </div>
            <p>
              Whether you need prayer, a story that helps you keep going, or music
              that turns your attention toward hope, there is a gentle next step.
            </p>
          </div>
          <div className="ways-grid">
            <Link className="way-card way-card--wide" href="/watch">
              <span className="way-card__icon">▶</span>
              <span>
                <small>Watch</small>
                <strong>Hear the testimony in Cynthia’s own voice</strong>
              </span>
              <ArrowIcon />
            </Link>
            <a className="way-card" href={emailHref("Prayer request")}>
              <span className="way-card__icon">✦</span>
              <span>
                <small>Prayer</small>
                <strong>Share what you are carrying</strong>
              </span>
              <ArrowIcon />
            </a>
            <Link className="way-card" href="/music">
              <span className="way-card__icon">♪</span>
              <span>
                <small>Listen</small>
                <strong>Find Cynthia’s music</strong>
              </span>
              <ArrowIcon />
            </Link>
            <Link className="way-card way-card--plum" href="/connect">
              <span className="way-card__icon">○</span>
              <span>
                <small>Invite</small>
                <strong>Begin a conversation about speaking or ministry</strong>
              </span>
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="watch-feature">
        <div className="shell watch-feature__grid">
          <div className="watch-feature__copy">
            <p className="eyebrow eyebrow--light">Featured conversation</p>
            <h2>Listen before you decide what the story means.</h2>
            <p>
              In this long-form interview with Janie Duvall, Cynthia speaks about
              childhood, the collision, her account of heaven, recovery, music,
              prayer and the ministry that followed.
            </p>
            <Link className="text-link text-link--light" href="/watch">
              Browse the interview archive <ArrowIcon />
            </Link>
          </div>
          <div className="video-frame">
            <iframe
              src="https://www.youtube-nocookie.com/embed/LiPjSlNHTYg"
              title="Cynthia Rotenberger shares her testimony in an interview with Janie Duvall"
              width="560"
              height="315"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="section blessing-section">
        <div className="shell blessing-section__inner">
          <ThreadMark className="blessing-section__mark" />
          <p className="eyebrow">A word for the road</p>
          <h2>You are seen. You are not beyond love. Your story is not over.</h2>
          <p>
            If Cynthia’s witness awakens a question, a memory or a need for prayer,
            you are welcome to reach out—without performance and without pressure.
          </p>
          <a className="button button--ink" href={emailHref("A note for Cynthia")}>
            Write to Cynthia <ArrowIcon />
          </a>
        </div>
      </section>
    </main>
  );
}
