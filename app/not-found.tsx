import Link from "next/link";
import { ArrowIcon, ThreadMark } from "./components/ThreadMark";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <div className="shell not-found__inner">
        <ThreadMark />
        <p className="eyebrow eyebrow--light">Page not found</p>
        <h1>The thread continues from here.</h1>
        <p>The page you followed could not be found.</p>
        <Link className="button button--gold" href="/">
          Return home <ArrowIcon />
        </Link>
      </div>
    </main>
  );
}
