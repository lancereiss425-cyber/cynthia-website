"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { primaryNav } from "../data";
import { ThreadMark } from "./ThreadMark";

export function SiteHeader() {
  const pathname = usePathname();
  const [navOpen, setNavOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="shell site-header__inner">
          <Link className="brand" href="/" aria-label="Cynthia Rotenberger — home">
            <ThreadMark className="brand__mark" />
            <span className="brand__type">
              <strong>Cynthia Rotenberger</strong>
              <span>Standing in the Gap</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {primaryNav.map((item) => (
              <Link
                aria-current={pathname === item.href ? "page" : undefined}
                className={pathname === item.href ? "is-active" : undefined}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div
            className={navOpen ? "mobile-nav is-open" : "mobile-nav"}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setNavOpen(false);
              }
            }}
          >
            <button
              aria-controls="mobile-primary-navigation"
              aria-expanded={navOpen}
              aria-label={navOpen ? "Close navigation" : "Open navigation"}
              className="mobile-nav__toggle"
              onClick={() => setNavOpen((open) => !open)}
              type="button"
            >
              <span />
              <span />
              <span />
            </button>
            <nav
              aria-label="Mobile navigation"
              className="mobile-nav__panel"
              id="mobile-primary-navigation"
            >
              {primaryNav.map((item) => (
                <Link
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={pathname === item.href ? "is-active" : undefined}
                  href={item.href}
                  key={item.href}
                  onClick={() => setNavOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>
      {navOpen ? (
        <button
          aria-label="Close navigation"
          className="mobile-nav__backdrop"
          onClick={() => setNavOpen(false)}
          type="button"
        />
      ) : null}
    </>
  );
}
