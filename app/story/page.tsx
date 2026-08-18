import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { ArrowIcon, ThreadMark } from "../components/ThreadMark";
import { emailHref } from "../data";

export const metadata: Metadata = {
  title: "Her Story",
  description:
    "Cynthia Rotenberger’s personal testimony of childhood trauma, profound loss, an encounter she describes as heaven, and a life sent back to love.",
};

const chapters = [
  {
    number: "01",
    title: "Love before language",
    label: "Held",
    body: (
      <>
        <p>
          Cynthia’s story begins with childhood harm she did not cause and could
          not yet name. She recalls a night when fear seemed to fill the room—and
          then the sensation of a great hand surrounding her. The fear left.
        </p>
        <p>
          Years later, she would understand that memory as the protective presence
          of God. It became a thread she could trace across her life: love arriving
          before explanation, and presence meeting her where words could not.
        </p>
      </>
    ),
  },
  {
    number: "02",
    title: "A life interrupted",
    label: "The collision",
    body: (
      <>
        <p>
          A devastating collision took the life of Cynthia’s husband, Terry, and
          left her with life-threatening injuries. She describes being carried by
          an extraordinary peace through the rescue and leaving her body while she
          was being transported for emergency care.
        </p>
        <p>
          Cynthia’s account of what followed is spiritual testimony. She says she
          passed through darkness, called on Jesus and was brought into a realm she
          understood to be heaven—held every moment by a love more holy and more
          personal than she could express.
        </p>
      </>
    ),
  },
  {
    number: "03",
    title: "Truth over accusation",
    label: "Restored",
    body: (
      <>
        <p>
          In Cynthia’s telling, accusations rose against her: distorted versions
          of moments in which she had been harmed, coerced or ashamed. She says
          Jesus returned with her to those places—not to deepen the wound, but to
          tell the truth about it.
        </p>
        <p>
          “That was you and your kingdom. Not guilty,” she recalls Him saying to
          the accuser. For Cynthia, those words did more than end an argument. They
          began restoring an identity that trauma and blame had tried to rewrite.
        </p>
      </>
    ),
  },
  {
    number: "04",
    title: "A yes to return",
    label: "Sent",
    body: (
      <>
        <p>
          Cynthia says she was shown her young son, people who were praying for her
          and a world in need of the love of Jesus. Her response was simple and
          costly: “Send me back. I will do anything for You.”
        </p>
        <p>
          Recovery unfolded through emergency care, rehabilitation, repeated acts
          of courage and what Cynthia understands as the healing presence of God.
          Her return did not erase grief. It gave grief a direction: toward prayer,
          music, mercy and service.
        </p>
      </>
    ),
  },
];

export default function StoryPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Cynthia’s testimony"
        title="A witness shaped by mercy."
        intro="This is not a story about spectacle. It is Cynthia’s account of being met in trauma, held through death and grief, restored in truth, and sent back with love to give away."
        className="page-hero--story"
      >
        <div className="page-hero__actions">
          <Link className="button button--gold" href="/watch">
            Hear it in her voice <ArrowIcon />
          </Link>
          <a className="button button--ghost" href={emailHref("Prayer request after reading Cynthia’s story")}>
            Ask for prayer
          </a>
        </div>
      </PageHero>

      <section className="content-note">
        <div className="shell content-note__inner">
          <span aria-hidden="true">A gentle note</span>
          <p>
            This page refers to childhood abuse, serious injury, bereavement and
            spiritual warfare without graphic detail. Continue at your own pace.
          </p>
        </div>
      </section>

      <section className="section story-intro">
        <div className="shell story-intro__grid">
          <div>
            <p className="eyebrow">The center of the story</p>
            <h2>The love of Jesus has the final word.</h2>
          </div>
          <div className="prose prose--large">
            <p>
              Cynthia has told her story across decades, not to make trauma her
              identity, but to bear witness to the One she believes met her inside
              it and called her beloved.
            </p>
            <p>
              Some parts are biographical. Some are Cynthia’s interpretation of a
              near-death experience. All are shared here in that spirit: as her
              testimony, in language that honors both conviction and discernment.
            </p>
          </div>
        </div>
      </section>

      <section className="story-chapters" aria-label="Cynthia’s story in four chapters">
        <div className="shell">
          {chapters.map((chapter) => (
            <article className="story-chapter" key={chapter.number}>
              <div className="story-chapter__rail">
                <span>{chapter.number}</span>
                <ThreadMark />
                <small>{chapter.label}</small>
              </div>
              <div className="story-chapter__body">
                <h2>{chapter.title}</h2>
                <div className="prose">{chapter.body}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="terry-memory">
        <div className="shell terry-memory__inner">
          <p className="eyebrow eyebrow--light">Terry</p>
          <blockquote>
            <p>“See you later.”</p>
            <footer>
              The simple words Cynthia says she and her husband exchanged in heaven
            </footer>
          </blockquote>
          <p className="terry-memory__copy">
            Cynthia describes this moment not as a denial of loss, but as a gift of
            closure: grief held inside the hope that love and life continue beyond
            a final earthly goodbye.
          </p>
        </div>
      </section>

      <section className="section message-section">
        <div className="shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">What Cynthia carries forward</p>
              <h2>The message beneath the moments</h2>
            </div>
            <p>
              The language of Cynthia’s witness is urgent, but its center is love:
              turn toward Jesus, forgive without surrendering truth, and receive
              the identity shame tried to steal.
            </p>
          </div>
          <div className="message-grid">
            <article>
              <span>01</span>
              <h3>Pursue love</h3>
              <p>Make love—not platform, fear or spiritual sensation—the great quest.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Return to truth</h3>
              <p>Repentance is a turn toward God; it is never permission to blame a victim.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Forgive with wisdom</h3>
              <p>Forgiveness can coexist with safety, justice, boundaries and appropriate care.</p>
            </article>
            <article>
              <span>04</span>
              <h3>Stand in the gap</h3>
              <p>Prayer becomes love in action when it remembers people others overlook.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="discernment-section">
        <div className="shell discernment-section__grid">
          <div>
            <p className="eyebrow">Read with care</p>
            <h2>Testimony is an invitation, not a demand.</h2>
          </div>
          <div>
            <p>
              Cynthia’s descriptions of heaven, healing and spiritual warfare are
              presented as her personal recollection and Christian interpretation.
              This site does not ask readers to suspend discernment, replace medical
              or mental-health care, or ignore practical safety.
            </p>
            <p>
              If the story touches a tender place, move slowly. Talk with someone
              trustworthy. Prayer and professional support can belong in the same
              healing journey.
            </p>
          </div>
        </div>
      </section>

      <section className="section story-next">
        <div className="shell story-next__inner">
          <ThreadMark />
          <p className="eyebrow">Continue gently</p>
          <h2>Hear the pauses, the tears and the hope in Cynthia’s own voice.</h2>
          <Link className="button button--ink" href="/watch">
            Watch the full conversation <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
