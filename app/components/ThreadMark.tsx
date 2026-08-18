export function ThreadMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 72 44"
      role="img"
      aria-label="A continuous golden thread"
    >
      <path
        d="M5 29C17 6 30 7 35 22c4 12 14 17 23 6 5-6 7-12 9-18"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.25"
      />
      <circle cx="5" cy="29" r="2.5" fill="currentColor" />
    </svg>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 10h11M11 5l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}
