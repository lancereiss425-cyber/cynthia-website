/* eslint-disable @next/next/no-img-element -- Precompressed local WebP asset uses explicit dimensions and no runtime optimizer. */
import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { ArrowIcon, ThreadMark } from "../components/ThreadMark";
import { emailHref, ministry } from "../data";

export const metadata: Metadata = {
  title: "Music",
  description:
    "Listen to the Christian music of Cynthia Rotenberger, Lance Reiss and Kairos888Maranatha, including For Such a Time as This.",
};

const releases = [
  {
    year: "2013",
    title: "The New Breed Arising / The Fire of Pentecost / For Such a Time as This",
    artist: "Cynthia Rotenberger & Lance Reiss",
    tracks: ["For Such a Time as This", "The New Breed Are Rising", "The Armies of God Arising"],
    apple: ministry.links.appleMusic,
    spotify: "https://open.spotify.com/album/0oMFaC7yWrzTWT8twtRf1S",
  },
  {
    year: "2008",
    title: "The Wedding Invitation",
    artist: "Kairos888Maranatha",
    tracks: ["The Wedding Invitation", "The Voice of Prophecy", "It Shall Spring Forth", "My Beloved Is Mine"],
    apple: "https://music.apple.com/ca/artist/kairos888maranatha/387561682",
    spotify: null,
  },
] as const;

export default function MusicPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Music as prayer"
        title="An offering before it is an audience."
        intro="From childhood hymns played by ear to songs written for a moment of spiritual urgency, music has been one of Cynthia’s longest conversations with God."
        className="page-hero--music"
      >
        <div className="page-hero__actions">
          <a className="button button--gold" href={ministry.links.appleMusic} target="_blank" rel="noreferrer">
            Listen on Apple Music <ArrowIcon />
          </a>
          <a className="button button--ghost" href={ministry.links.spotify} target="_blank" rel="noreferrer">
            Open Spotify
          </a>
        </div>
      </PageHero>

      <section className="music-visual">
        <div className="shell music-visual__grid">
          <figure>
            <img
              src="/images/cynthia-music.webp"
              alt="Symbolic AI-created artwork of a grand piano in morning light with a fine golden thread becoming a musical staff"
              width="1536"
              height="1024"
            />
            <figcaption>Original symbolic artwork · not a documentary photograph</figcaption>
          </figure>
          <div className="music-visual__quote">
            <ThreadMark />
            <blockquote>
              <p>“I’d just sit and play to the Lord.”</p>
              <footer>— Cynthia, remembering the piano as a child</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section music-origin">
        <div className="shell music-origin__grid">
          <div>
            <p className="eyebrow">Where it began</p>
            <h2>Love learned at the keys.</h2>
          </div>
          <div className="prose prose--large">
            <p>
              Cynthia remembers hearing “How Great Thou Art” in church at nine years
              old, feeling what she describes as electricity move through her, then
              going home and playing the hymn by ear.
            </p>
            <p>
              The piano became a place of solitude, prayer and formation. Through
              injury and recovery, she says she had to relearn the grand piano more
              than once. Returning to the keys became part of returning to herself.
            </p>
          </div>
        </div>
      </section>

      <section className="releases-section">
        <div className="shell">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">Verified releases</p>
            <h2>Listen to the music</h2>
          </div>
          <div className="release-list">
            {releases.map((release, index) => (
              <article className="release-row" key={release.title}>
                <div className="release-row__index">0{index + 1}</div>
                <div className="release-row__main">
                  <p className="release-row__meta">{release.year} · {release.artist}</p>
                  <h3>{release.title}</h3>
                  <ol>
                    {release.tracks.map((track) => <li key={track}>{track}</li>)}
                  </ol>
                </div>
                <div className="release-row__links">
                  <a className="text-link" href={release.apple} target="_blank" rel="noreferrer">
                    Apple Music <ArrowIcon />
                  </a>
                  {release.spotify ? (
                    <a className="text-link" href={release.spotify} target="_blank" rel="noreferrer">
                      Spotify <ArrowIcon />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="music-name-section">
        <div className="shell music-name-section__grid">
          <div className="music-name-section__monogram">K<span>888</span>M</div>
          <div>
            <p className="eyebrow eyebrow--light">Kairos888Maranatha</p>
            <h2>Music for the moment when time meets calling.</h2>
            <p>
              Cynthia’s music has also appeared under the project name
              Kairos888Maranatha. “Kairos” carries the sense of an appointed moment;
              “Maranatha” is the ancient prayer, “Come, Lord.” The older YouTube
              username uses 777, but the established music name is 888.
            </p>
            <a className="text-link text-link--light" href={ministry.links.legacyYoutube} target="_blank" rel="noreferrer">
              Visit the legacy music archive <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="section music-invite">
        <div className="shell music-invite__inner">
          <p className="eyebrow">Bring the music into the room</p>
          <h2>Interested in music, testimony or ministry?</h2>
          <p>
            Use the contact below to begin a conversation. No booking promises are
            made here; Cynthia can respond with what is possible in the present season.
          </p>
          <div className="button-row">
            <a className="button button--ink" href={emailHref("Music or ministry invitation")}>
              Begin a conversation <ArrowIcon />
            </a>
            <Link className="button button--outline" href="/ministry">
              Explore the ministry
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
