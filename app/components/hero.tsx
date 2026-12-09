import { motion } from "motion/react";

import { CLOCKS, ELEMENTS } from "~/lib/content";
import { useClock } from "~/lib/hooks";
import { AccessForm } from "./access-form";
import { ElementTile } from "./element-tile";
import { Malachite } from "./malachite";

const EASE = [0.22, 1, 0.36, 1] as const;
const LINES = ["Copper and 3T,", "traded on", "verified ground."];

function Clock({ city, tz }: { city: string; tz: string }) {
  const time = useClock(tz);
  return (
    <li>
      {city} <time>{time}</time>
    </li>
  );
}

export function Hero() {
  return (
    <section className="hero on-dark" id="top">
      <Malachite className="hero-stone" />

      <div className="frame hero-body">
        <h1 aria-label={LINES.join(" ")}>
          {LINES.map((line, i) => (
            <span className="line" key={line} aria-hidden="true">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, delay: 0.2 + i * 0.1, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          className="hero-row"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
        >
          <p className="lede">
            Lynzi is a physical metals desk for copper cathode, tin, tantalum and tungsten. We source from vetted
            African producers and sell to refiners, smelters and industrial buyers worldwide, with every lot documented
            from mine to vessel.
          </p>
          <AccessForm
            variant="compact"
            note="We're onboarding our first group of counterparties."
            thanks="Someone from the desk will contact you to begin onboarding."
          />
        </motion.div>

        <div className="hero-foot">
          <ul className="hero-tiles" aria-label="Metals we trade">
            {ELEMENTS.map((el, i) => (
              <motion.li
                key={el.sym}
                initial={{ opacity: 0, y: 28, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 140,
                  damping: 18,
                  delay: 1 + i * 0.09,
                }}
              >
                <a
                  href="#commodities"
                  aria-label={`${el.name}, ${el.ore.toLowerCase()}`}
                >
                  <ElementTile
                    el={el}
                    showOre
                    className={i === 0 ? "tile-copper" : ""}
                  />
                </a>
              </motion.li>
            ))}
          </ul>
          <motion.ul
            className="clocks"
            aria-label="Local time across our markets"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
          >
            {CLOCKS.map((c) => (
              <Clock key={c.city} city={c.city} tz={c.tz} />
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
