import { motion } from "motion/react";

/**
 * Concentric, wobbly bands like a polished slice of malachite, the copper
 * ore the Copperbelt is known for. Paths are generated deterministically so
 * server and client markup match.
 */
const RINGS = 22;
const STEPS = 96;

function ring(i: number) {
  const base = 26 + i * 21;
  const phase = i * 0.47;
  const pts: string[] = [];
  for (let s = 0; s <= STEPS; s++) {
    const t = (s / STEPS) * Math.PI * 2;
    const wobble =
      1 +
      0.07 * Math.sin(3 * t + phase) +
      0.035 * Math.sin(5 * t - phase * 1.7) +
      0.02 * Math.sin(9 * t + i);
    const r = base * wobble;
    const x = Math.cos(t) * r * 1.08;
    const y = Math.sin(t) * r * 0.92;
    pts.push(`${s === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join("") + "Z";
}

const PATHS = Array.from({ length: RINGS }, (_, i) => ({
  d: ring(i),
  // Alternate thick dark and thin bright bands, as in the stone.
  width: i % 3 === 0 ? 9 : i % 3 === 1 ? 2.5 : 5,
  tone: i % 2 === 0 ? "var(--band-a)" : "var(--band-b)",
}));

export function Malachite({
  className = "",
  animate = true,
}: {
  className?: string;
  animate?: boolean;
}) {
  return (
    <svg
      className={`malachite ${className}`.trim()}
      viewBox="-500 -500 1000 1000"
      aria-hidden="true"
      focusable="false"
    >
      <g className="malachite-spin">
        {PATHS.map((p, i) =>
          animate ? (
            <motion.path
              key={i}
              d={p.d}
              fill="none"
              stroke={p.tone}
              strokeWidth={p.width}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                duration: 2.4,
                delay: 0.15 + i * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          ) : (
            <path
              key={i}
              d={p.d}
              fill="none"
              stroke={p.tone}
              strokeWidth={p.width}
            />
          ),
        )}
      </g>
    </svg>
  );
}
