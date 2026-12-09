import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

import {
  CHAIN,
  CONTACT_EMAIL,
  COPPER,
  FRAMEWORKS,
  IMAGES,
  MARKETS,
  PILLARS,
  SOURCES,
  SRCSET,
  STEPS,
  THREE_T,
  type Spec,
} from "~/lib/content";
import { prefersReducedMotion } from "~/lib/hooks";
import { AccessForm } from "./access-form";
import { ElementTile } from "./element-tile";
import { Logo } from "./logo";
import { Malachite } from "./malachite";

/* ───────── Why Lynzi ───────── */
export function Statement() {
  return (
    <section className="sec on-light statement" aria-labelledby="why-title">
      <div className="frame">
        <div className="st-grid">
          <div>
            <h2 id="why-title" className="h-section">
              One accountable desk instead of a broker chain.
            </h2>
            <p className="st-lede">
              Too much of the physical metals trade runs on broker chains,
              paperwork nobody can check, and money that moves before the metal
              does. Lynzi replaces that with three things every trade has to
              pass.
            </p>
          </div>
          <figure className="st-img wipe">
            <img
              src={IMAGES.openPit}
              srcSet={SRCSET[IMAGES.openPit]}
              sizes="(max-width: 1040px) 100vw, 45vw"
              alt="Terraced open-pit mine with haul roads cut into the rock"
              loading="lazy"
            />
          </figure>
        </div>
        <ul className="pillars">
          {PILLARS.map((p) => (
            <li className="pillar" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── Pit to port ───────── */
export function PitToPort() {
  const wrapRef = useRef<HTMLOListElement>(null);
  const [open, setOpen] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Step through the panels while in view, until the visitor takes over.
  useEffect(() => {
    if (!visible || paused || prefersReducedMotion()) return;
    const id = setInterval(() => setOpen((o) => (o + 1) % CHAIN.length), 4500);
    return () => clearInterval(id);
  }, [visible, paused]);

  return (
    <section className="sec on-dark chain" aria-labelledby="chain-title">
      <div className="frame chain-head">
        <h2 id="chain-title" className="h-section">
          Provenance is part of the product.
        </h2>
        <p>
          Every lot carries its record from the mine site, through the smelter,
          to the vessel.
        </p>
      </div>
      <ol
        className="panels"
        ref={wrapRef}
        onMouseLeave={() => setPaused(false)}
      >
        {CHAIN.map((c, i) => (
          <li
            key={c.step}
            className={`panel${open === i ? " on" : ""}`}
            tabIndex={0}
            onMouseEnter={() => {
              setPaused(true);
              setOpen(i);
            }}
            onFocus={() => {
              setPaused(true);
              setOpen(i);
            }}
            onBlur={() => setPaused(false)}
          >
            <img
              src={c.img}
              srcSet={SRCSET[c.img]}
              sizes="(max-width: 760px) 100vw, 60vw"
              alt={c.alt}
              loading="lazy"
              style={{ objectPosition: c.position }}
            />
            <div className="panel-tx">
              <span className="panel-step">
                <b>{i + 1}</b> {c.step}
              </span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ───────── Commodities ───────── */
function Specs({ rows }: { rows: Spec[] }) {
  return (
    <dl className="specs">
      {rows.map((r) => (
        <div key={r.label}>
          <dt>{r.label}</dt>
          <dd>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Commodities() {
  const figRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: figRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      className="sec on-light commodities"
      id="commodities"
      aria-labelledby="metals-title"
    >
      <div className="frame">
        <div className="c-head">
          <h2 id="metals-title" className="h-section">
            Four metals, one standard of proof.
          </h2>
          <p>
            We focus on metals from the Central African Copperbelt and the Great
            Lakes region, where provenance matters most and is hardest to prove.
          </p>
        </div>

        <article className="flagship">
          <figure className="fl-img wipe" ref={figRef}>
            <motion.img
              style={{ y }}
              src={COPPER.img}
              srcSet={SRCSET[COPPER.img]}
              sizes="(max-width: 1040px) 100vw, 58vw"
              alt={COPPER.alt}
              loading="lazy"
            />
          </figure>
          <div className="fl-tx">
            <ElementTile
              el={COPPER.element}
              size="lg"
              className="tile-copper"
            />
            <h3>{COPPER.name}</h3>
            <p className="desc">{COPPER.desc}</p>
            <Specs rows={COPPER.specs} />
            <p className="caption">{COPPER.caption}</p>
          </div>
        </article>

        <h3 className="three-title">The 3T minerals</h3>
        <ul className="three">
          {THREE_T.map((m) => (
            <li className="mineral" key={m.element.sym}>
              <figure className="mn-img">
                <img src={m.img} alt={m.alt} loading="lazy" />
              </figure>
              <div className="mn-tx">
                <ElementTile el={m.element} />
                <h4>
                  {m.element.name}
                  <span>{m.element.ore}</span>
                </h4>
                <p className="desc">{m.desc}</p>
                <Specs
                  rows={[
                    { label: "Grade basis", value: m.grade },
                    {
                      label: "Provenance",
                      value: "Mine-site chain of custody",
                    },
                  ]}
                />
              </div>
            </li>
          ))}
        </ul>
        <p className="caption">
          Specimen photos are illustrative and do not show Lynzi inventory.
        </p>
      </div>
    </section>
  );
}

/* ───────── Process ───────── */
export function Process() {
  const stepsRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: stepsRef,
    offset: ["start 85%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });
  const [lit, setLit] = useState(-1);

  useEffect(
    () =>
      progress.on("change", (v) => {
        setLit(Math.floor(v * STEPS.length + 0.15) - 1);
      }),
    [progress],
  );

  return (
    <section
      className="sec on-dark process"
      id="process"
      aria-labelledby="process-title"
    >
      <div className="frame">
        <h2 id="process-title" className="h-section">
          How a trade moves, from mine site to bill of lading.
        </h2>
        <ol className="steps" ref={stepsRef}>
          <motion.span
            className="track"
            style={{ scaleX: progress }}
            aria-hidden="true"
          />
          {STEPS.map((s, i) => (
            <li key={s.title} className={`step${i <= lit ? " lit" : ""}`}>
              <span className="step-n">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── Compliance ───────── */
export function Compliance() {
  return (
    <section
      className="sec on-light compliance"
      id="compliance"
      aria-labelledby="comp-title"
    >
      <div className="frame comp-grid">
        <div>
          <h2 id="comp-title" className="h-section">
            3T minerals are regulated. We built around that.
          </h2>
          <p className="intro">
            Tin, tantalum and tungsten from the Great Lakes region carry real
            reporting obligations for whoever buys them. Our onboarding and
            documentation are designed to support those obligations, not to work
            around them.
          </p>
        </div>
        <div>
          <dl className="frameworks">
            {FRAMEWORKS.map((f) => (
              <div className="fw" key={f.code}>
                <dt>{f.code}</dt>
                <dd>
                  <strong>{f.title}</strong>
                  {f.body}
                </dd>
              </div>
            ))}
          </dl>
          <p className="disclaim">
            Lynzi supports counterparties' due diligence. It is not a
            certification body, and each party remains responsible for its own
            regulatory obligations.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────── Markets ───────── */
export function Markets() {
  return (
    <section className="sec markets on-dark" id="markets" aria-labelledby="markets-title">
      <div className="frame">
        <div className="mk-head">
          <h2 id="markets-title" className="h-section">
            Sourced in Africa. Sold worldwide.
          </h2>
          <p>
            We buy from vetted producers in Central and East Africa and sell to refiners, smelters, traders and
            manufacturers wherever they operate. Every lot ships against a bill of lading to the port named in the
            contract.
          </p>
        </div>

        <div className="route">
          <div className="route-end">
            <h3>Sourced from</h3>
            <ul>
              {SOURCES.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <svg className="route-line" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d="M2 10 H190"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M184 4 L194 10 L184 16"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ delay: 1.3, duration: 0.4 }}
            />
          </svg>
          <div className="route-end">
            <h3>Sold to buyers in</h3>
            <ul>
              {MARKETS.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="coords">
          <div>
            <dt>Headquarters</dt>
            <dd>Nairobi, Kenya</dd>
          </div>
          <div>
            <dt>Contact the desk</dt>
            <dd>
              {CONTACT_EMAIL ? (
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              ) : (
                <a href="#access">Use the request form</a>
              )}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/* ───────── Access ───────── */
export function Access() {
  return (
    <section
      className="sec on-dark cta"
      id="access"
      aria-labelledby="access-title"
    >
      <Malachite className="cta-stone" animate={false} />
      <div className="frame cta-grid">
        <div>
          <h2 id="access-title" className="h-display">
            Trade with people you can verify.
          </h2>
          <p className="sub">
            We're onboarding our first group of buyers and producers. Tell us
            who you are and what you trade, and someone from the desk will
            review your request.
          </p>
        </div>
        <div className="cta-card">
          <AccessForm
            variant="full"
            note="Registering interest is free."
            thanks="Someone from the desk will review it and contact you to begin onboarding."
          />
        </div>
      </div>
    </section>
  );
}

/* ───────── Footer ───────── */
export function Footer() {
  return (
    <footer className="on-dark">
      <div className="frame">
        <div className="foot">
          <div>
            <div className="wordmark">
              <Logo />
            </div>
            <p>Physical metals desk. Sourced in Africa, sold worldwide.</p>
          </div>
          <nav className="foot-links" aria-label="Footer">
            <a href="#commodities">Commodities</a>
            <a href="#compliance">Compliance</a>
            {CONTACT_EMAIL ? (
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            ) : (
              <a href="#access">Request access</a>
            )}
          </nav>
        </div>
        <p className="credits">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
          Lynzi. Photography: open-pit mine by Lj.
          Filipović; aerial mine site by Ivan Bandura; port at night by Rana
          Kaname, all via{" "}
          <a
            href="https://unsplash.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Unsplash
          </a>
          . Copper cathode bundles by ChrisFountain,{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Bundles_of_cathode_copper.png"
            target="_blank"
            rel="noopener noreferrer"
          >
            Wikimedia Commons
          </a>
          ,{" "}
          <a
            href="https://creativecommons.org/licenses/by-sa/3.0/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CC BY-SA 3.0
          </a>
          ; resized and compressed, and shared under the same licence. Molten copper: photograph by Daniel M. Flanagan, U.S.
          Geological Survey, used with permission from Freeport-McMoRan Inc.
          Mineral specimens: U.S. Geological Survey, public domain.
        </p>
      </div>
    </footer>
  );
}
