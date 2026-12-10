export function BugleEmblem() {
  return (
    <span className="bugle-emblem" aria-hidden="true">
      <svg viewBox="0 0 120 96" className="bugle-emblem-svg">
        {/* Laurel wreath */}
        <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M28 68c-9-9-11-23-5-36" />
          <path d="M92 68c9-9 11-23 5-36" />
          <path d="M36 74c8 5 16 7 24 7s16-2 24-7" />
        </g>
        <g fill="currentColor">
          {/* Left wreath leaves */}
          <ellipse cx="22" cy="57" rx="4.5" ry="2.2" transform="rotate(-35 22 57)" />
          <ellipse cx="20" cy="46" rx="4.5" ry="2.2" transform="rotate(-15 20 46)" />
          <ellipse cx="22" cy="35" rx="4.5" ry="2.2" transform="rotate(15 22 35)" />
          <ellipse cx="29" cy="67" rx="4.5" ry="2.2" transform="rotate(-55 29 67)" />
          <ellipse cx="40" cy="75" rx="4.5" ry="2.2" transform="rotate(-75 40 75)" />
          {/* Right wreath leaves */}
          <ellipse cx="98" cy="57" rx="4.5" ry="2.2" transform="rotate(35 98 57)" />
          <ellipse cx="100" cy="46" rx="4.5" ry="2.2" transform="rotate(15 100 46)" />
          <ellipse cx="98" cy="35" rx="4.5" ry="2.2" transform="rotate(-15 98 35)" />
          <ellipse cx="91" cy="67" rx="4.5" ry="2.2" transform="rotate(55 91 67)" />
          <ellipse cx="80" cy="75" rx="4.5" ry="2.2" transform="rotate(75 80 75)" />
        </g>
        {/* Bugle horn tilted diagonally */}
        <g transform="rotate(-24 60 44)">
          <path
            d="M20 45h12l4-3h14c6 0 11 4 11 9s-5 9-11 9H38c-5 0-8-3-8-7h5c0 2 2 3 4 3h11c3 0 6-2 6-5s-3-5-6-5H36l-4 3H20v-4z"
            fill="currentColor"
          />
          <path
            d="M49 41l28-11c2 9 2 18 0 27L49 46z"
            fill="currentColor"
          />
          <ellipse cx="80" cy="43.5" rx="4.2" ry="14" fill="none" stroke="currentColor" strokeWidth="2.8" />
          <rect x="16" y="43.5" width="6" height="7" rx="1.5" fill="currentColor" />
        </g>
      </svg>
    </span>
  );
}

export function BugleBanner({ heading = false }: { heading?: boolean }) {
  const Word = heading ? "h1" : "p";
  return (
    <div className="bugle-banner">
      <Word className="bugle-wordmark" aria-label="The Daily Bugle">
        <span className="bugle-word bugle-word-left">DAILY</span>
        <BugleEmblem />
        <span className="bugle-word bugle-word-right">BUGLE</span>
      </Word>
    </div>
  );
}
