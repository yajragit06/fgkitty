/** Original illustration: a cat lounging on a stack of shopping goods. */
export function HeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 440" className={className} role="img" aria-label="Illustration of a happy cat with pet supplies">
      {/* backdrop blob */}
      <path
        d="M240 24c96 0 196 52 214 150 18 99-48 214-160 240-112 27-238-24-268-120C-4 198 40 92 118 52 152 34 196 24 240 24Z"
        fill="#fbe3ec"
      />
      <circle cx="400" cy="80" r="14" fill="#f6c4d7" />
      <circle cx="70" cy="330" r="10" fill="#f6c4d7" />

      {/* food bag */}
      <g transform="translate(78 196)">
        <path d="M10 0h110l12 196H-2Z" fill="#cc4e7e" />
        <path d="M10 0h110l-8 22H18Z" fill="#b23b69" />
        <rect x="26" y="70" width="78" height="62" rx="14" fill="#fff8fa" />
        <path d="M65 84c-10 0-18 7-18 16 0 10 18 20 18 20s18-10 18-20c0-9-8-16-18-16Z" fill="#cc4e7e" />
        <rect x="34" y="150" width="62" height="8" rx="4" fill="#fff8fa" opacity=".7" />
      </g>

      {/* box the cat sits on */}
      <g transform="translate(200 268)">
        <rect width="200" height="128" rx="12" fill="#2b1a23" />
        <rect y="0" width="200" height="26" rx="10" fill="#3d2833" />
        <rect x="80" y="52" width="40" height="40" rx="10" fill="#cc4e7e" />
      </g>

      {/* yarn ball */}
      <g transform="translate(392 360)">
        <circle r="34" fill="#ec9bbb" />
        <path d="M-30-12c20 8 40 8 60 0M-32 6c22 10 44 10 64 0M-18-28c10 18 14 38 10 58M8-32c8 20 10 42 4 64" stroke="#b23b69" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M-30 20c-30 30-80 20-120 30" stroke="#b23b69" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* cat */}
      <g transform="translate(212 92)">
        {/* tail */}
        <path d="M168 168c40-6 52-50 30-80" stroke="#dd709b" strokeWidth="18" fill="none" strokeLinecap="round" />
        {/* body */}
        <path d="M40 176c-8-60 18-104 72-104s84 44 76 104Z" fill="#dd709b" />
        <path d="M78 176c-4-36 10-64 34-64s38 28 34 64Z" fill="#fff8fa" />
        {/* head */}
        <path d="M30 70 22 6c-1-6 6-10 11-6l40 30a90 90 0 0 1 78 0l40-30c5-4 12 0 11 6l-8 64c6 12 8 22 8 30 0 44-40 66-90 66S22 144 22 100c0-8 2-18 8-30Z" fill="#dd709b" />
        <path d="M34 22 54 38 38 52Z" fill="#f6c4d7" />
        <path d="M178 22 158 38l16 14Z" fill="#f6c4d7" />
        {/* stripes */}
        <path d="M106 34v18M92 38l4 14M120 38l-4 14" stroke="#b23b69" strokeWidth="5" strokeLinecap="round" />
        {/* eyes (happy) */}
        <path d="M66 98c6-8 18-8 24 0M122 98c6-8 18-8 24 0" stroke="#2b1a23" strokeWidth="6" fill="none" strokeLinecap="round" />
        {/* nose & mouth */}
        <path d="M100 112h12l-6 7Z" fill="#2b1a23" />
        <path d="M106 119c-2 8-12 10-16 4M106 119c2 8 12 10 16 4" stroke="#2b1a23" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* cheeks */}
        <circle cx="58" cy="118" r="9" fill="#ff9ec0" opacity=".45" />
        <circle cx="154" cy="118" r="9" fill="#ff9ec0" opacity=".45" />
        {/* whiskers */}
        <path d="M44 112H8M46 122l-34 8M168 112h36M166 122l34 8" stroke="#2b1a23" strokeWidth="2.5" strokeLinecap="round" />
        {/* paws */}
        <ellipse cx="80" cy="176" rx="18" ry="10" fill="#fff8fa" />
        <ellipse cx="144" cy="176" rx="18" ry="10" fill="#fff8fa" />
      </g>

      {/* sparkle */}
      <path d="M150 110l6 16 16 6-16 6-6 16-6-16-16-6 16-6Z" fill="#cc4e7e" />
      <path d="M430 210l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="#2b1a23" />
    </svg>
  );
}
