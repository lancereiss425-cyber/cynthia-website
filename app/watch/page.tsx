import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { ArrowIcon } from "../components/ThreadMark";
import { interviewLinks } from "../data";

export const metadata: Metadata = {
  title: "Watch",
  description:
    "Watch Cynthia Rotenberger share her testimony, message and ministry in long-form interviews.",
};

export default function WatchPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="The interview archive"
        title="Hear the story in her own voice."
        intro="Long-form conversations leave room for context, emotion and the details a headline cannot hold. Begin with the featured interview, then explore the wider public archive."
        className="page-hero--watch"
      />

      <section className="featured-watch">
        <div className="shell featured-watch__grid">
          <div className="video-frame video-frame--large">
            <iframe
              src="https://www.youtube-nocookie.com/embed/LiPjSlNHTYg"
              title="Cynthia Rotenberger shares her testimony with Janie Duvall"
              width="1120"
              height="630"
              loading="eager"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className="featured-watch__info">
            <p className="eyebrow">Featured · August 8, 2026</p>
            <h2>I Died & Found My Husband in Heaven Waiting for Me</h2>
            <p>
              In conversation with Janie Duvall, Cynthia shares childhood memories,
              the collision, her account of heaven, her return, recovery, music,
              intercession and the present heart of the ministry.
            </p>
            <p className="watch-runtime">Long-form interview · YouTube</p>
          </div>
        </div>
      </section>

      <section className="section archive-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">More conversations</p>
              <h2>Follow the thread</h2>
            </div>
            <p>
              Each interview is hosted by its original publisher and opens in a new
              window. Titles belong to those publishers, not to this site.
            </p>
          </div>
          <div className="archive-grid">
            {interviewLinks.slice(1).map((item, index) => (
              <a className="archive-card" href={item.href} target="_blank" rel="noreferrer" key={item.href}>
                <span className="archive-card__number">0{index + 2}</span>
                <p className="archive-card__source">{item.source}</p>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
                <span className="archive-card__link">Watch on YouTube <ArrowIcon /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="watch-note">
        <div className="shell watch-note__grid">
          <div>
            <p className="eyebrow eyebrow--light">A note on testimony</p>
            <h2>Listen with openness. Discern with care.</h2>
          </div>
          <p>
            These conversations contain Cynthia’s first-person spiritual testimony,
            including extraordinary medical and near-death claims. They are linked
            as primary sources for what she says she experienced, not as independent
            verification of every claim.
          </p>
        </div>
      </section>
    </main>
  );
}
