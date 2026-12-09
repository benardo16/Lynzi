/** Lynzi leaf mark, redrawn as a stroke so it stays crisp at every size. */
export const LEAF_VIEWBOX = "195 175 660 660";
export const LEAF_PATHS = [
  "M716 202C766 312 800 470 720 578C648 678 456 700 338 632C288 568 284 448 368 368C450 290 560 284 640 252C672 240 696 222 716 202Z",
  "M270 802C266 720 290 656 336 604C396 534 470 494 520 470C546 456 566 442 578 422",
];

export function LeafMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`leaf ${className}`.trim()}
      viewBox={LEAF_VIEWBOX}
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="46"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {LEAF_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

/** Leaf plus wordmark. */
export function Logo() {
  return (
    <>
      <LeafMark />
      <span>Lynzi</span>
    </>
  );
}
