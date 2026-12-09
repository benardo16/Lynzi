import { useEffect, useRef, useState } from "react";

import {
  CHAIN,
  CONTACT_EMAIL,
  COPPER,
  FRAMEWORKS,
  IMAGES,
  PILLARS,
  STEPS,
  THREE_T,
} from "~/lib/content";
import { prefersReducedMotion, useScrollFrame } from "~/lib/hooks";
import { AccessForm } from "./access-form";
import { Wordmark } from "./nav";

const d = (i: number) => (i > 0 ? ` d${Math.min(i, 3)}` : "");

function Label({ n, children, reveal = true }: { n: string; children: React.ReactNode; reveal?: boolean }) {
  return (
    <div className={`label mono${reveal ? " rv" : ""}`}>
      <b>{n}</b> {children}
    </div>
  );
}

/* ───────── 01 Why Lynzi ───────── */
export function Statement() {
  return (
    <section className="light sec statement">
      <div className="frame">
        <Label n="01">Why Lynzi</Label>
        <div className="hair" style={{ marginTop: 20 }} />
        <div className="st-grid">
          <div className="st-text">
            <h2 className="rv">
              Too much of the regional metals trade runs on broker chains, unverifiable paperwork and money
              that moves before the metal does. <em>Lynzi is built to replace that</em> with one accountable
              desk.
            </h2>
          </div>
          <figure className="st-img wipe">
            <img src={IMAGES.openPit} alt="Terraced open-pit mine with haul roads cut into the rock" loading="lazy" />
            <figcaption className="mono">
              <span>Open-pit operation</span>
              <span>Benches · haul roads</span>
            </figcaption>
          </figure>
        </div>
        <div className="pillars">
          {PILLARS.map((p, i) => (
            <div className={`pillar rv${d(i)}`} key={p.tag}>
              <div className="n">— {p.tag}</div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 02 Pit to port ───────── */
export function PitToPort() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Gently cycle the open panel while in view, until the visitor takes over.
  useEffect(() => {
    if (!visible || paused || prefersReducedMotion()) return;
    setOpen((o) => o ?? 0);
    const id = setInterval(() => setOpen((o) => ((o ?? 0) + 1) % CHAIN.length), 4200);
    return () => clearInterval(id);
  }, [visible, paused]);

  return (
    <section className="chain dark">
      <div className="frame chain-head">
        <Label n="02">Pit to port</Label>
        <h2 className="rv">
          Provenance isn't paperwork. <em>It's the product.</em>
        </h2>
      </div>
      <div
        className="panels"
        ref={wrapRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {CHAIN.map((c, i) => (
          <figure
            key={c.step}
            className={`panel rv${d(i)}${!paused && open === i ? " on" : ""}`}
            tabIndex={0}
            onFocus={() => {
              setPaused(true);
              setOpen(i);
            }}
            onBlur={() => setPaused(false)}
          >
            <img src={c.img} alt={c.alt} loading="lazy" style={{ objectPosition: c.position }} />
            <figcaption>
              <span className="mono">{c.step}</span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ───────── 03 Commodities ───────── */
function Specs({ rows, className = "" }: { rows: { label: string; value: string }[]; className?: string }) {
  return (
    <dl className={`specs ${className}`.trim()}>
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
  const imgRef = useRef<HTMLImageElement>(null);

  // Subtle parallax on the flagship photo.
  useScrollFrame(() => {
    const img = imgRef.current;
    if (!img || prefersReducedMotion()) return;
    const r = img.parentElement!.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.bottom > 0 && r.top < vh) {
      const p = (vh - r.top) / (vh + r.height);
      img.style.transform = `translate3d(0,${(p - 0.5) * -8}%,0)`;
    }
  });

  return (
    <section className="commodities dark sec" id="commodities">
      <div className="frame">
        <Label n="03">Commodities</Label>
        <div className="c-head">
          <h2 className="rv">
            Four metals.
            <br />
            One standard.
          </h2>
          <p className="rv d1">
            We focus on the metals that come out of the Central African Copperbelt and the Great Lakes region,
            where provenance matters most and is hardest to prove.
          </p>
        </div>
      </div>

      <article className="flagship">
        <figure className="fl-img wipe">
          <img ref={imgRef} src={COPPER.img} alt={COPPER.alt} loading="lazy" />
          <figcaption className="mono">{COPPER.caption}</figcaption>
        </figure>
        <div className="fl-tx">
          <div className="sym rv">
            {COPPER.sym}
            <sub>{COPPER.num}</sub>
          </div>
          <div className="mono rv" style={{ color: "var(--copper)", marginTop: 18 }}>
            Flagship commodity
          </div>
          <h3 className="rv">{COPPER.name}</h3>
          <p className="desc rv">{COPPER.desc}</p>
          <Specs rows={COPPER.specs} className="rv" />
        </div>
      </article>

      <div className="frame three-head">
        <div className="mono rv" style={{ color: "var(--stone)" }}>
          The 3T minerals
        </div>
      </div>
      <div className="three">
        {THREE_T.map((m, i) => (
          <article className={`spec rv${d(i)}`} key={m.sym}>
            <figure className="sp-img">
              <img src={m.img} alt={m.alt} loading="lazy" />
              <figcaption className="mono">{m.caption}</figcaption>
            </figure>
            <div className="sp-tx">
              <div className="sym sm">
                {m.sym}
                <sub>{m.num}</sub>
              </div>
              <h3>{m.name}</h3>
              <p className="desc">{m.desc}</p>
              <Specs
                rows={[
                  { label: "Grade basis", value: m.grade },
                  { label: "Provenance", value: "Mine-site chain of custody" },
                ]}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ───────── 04 Process ───────── */
export function Process() {
  const stepsRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useScrollFrame(() => {
    const el = stepsRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setProgress(Math.min(1, Math.max(0, (window.innerHeight * 0.78 - r.top) / (r.width * 0.55))));
  });

  return (
    <section className="light sec process" id="process" style={{ paddingTop: "clamp(40px,6vw,80px)" }}>
      <div className="frame">
        <Label n="04">How a trade moves</Label>
        <h2 className="rv">From mine site to bill of lading, on record.</h2>
        <div className="steps" ref={stepsRef}>
          <div className="track">
            <i style={{ transform: `scaleX(${progress})` }} />
          </div>
          {STEPS.map((s, i) => (
            <div
              key={s.title}
              className={`step rv${progress >= i / (STEPS.length - 1) - 0.02 ? " lit" : ""}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="k mono">{String(i + 1).padStart(2, "0")}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── 05 Compliance ───────── */
export function Compliance() {
  return (
    <section className="compliance dark sec" id="compliance">
      <div className="bg" aria-hidden="true">
        <img src={IMAGES.aerialMineBg} alt="" loading="lazy" />
      </div>
      <div className="frame">
        <Label n="05">Compliance</Label>
        <div className="comp-grid">
          <div>
            <h2 className="rv">
              3T minerals are regulated. <em>We built around that.</em>
            </h2>
            <p className="intro rv d1">
              Tin, tantalum and tungsten from the Great Lakes region carry real reporting obligations for whoever
              buys them. Lynzi's onboarding and documentation are designed to support those obligations, not work
              around them.
            </p>
          </div>
          <div className="frameworks">
            {FRAMEWORKS.map((f, i) => (
              <div className={`fw rv${d(i)}`} key={f.code}>
                <span className="mono">{f.code}</span>
                <div>
                  <h4>{f.title}</h4>
                  <p>{f.body}</p>
                </div>
              </div>
            ))}
            <p className="disclaim rv">
              Lynzi supports counterparties' due diligence. It is not a certification body, and each party remains
              responsible for its own regulatory obligations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── 06 Nairobi ───────── */
export function Nairobi() {
  return (
    <section className="city" id="nairobi">
      <figure className="ph">
        <img src={IMAGES.nairobiDay} alt="Nairobi central business district skyline by day" loading="lazy" />
        <figcaption className="mono">Nairobi CBD · 1°17′S 36°49′E</figcaption>
      </figure>
      <div className="tx">
        <Label n="06" reveal={false}>Headquarters</Label>
        <h2>Close to supply. Connected to the market.</h2>
        <p>
          Nairobi is East Africa's financial hub, a short flight from the Copperbelt and the Great Lakes producers,
          and on the same working day as buyers in Europe, the Gulf and Asia.
        </p>
        <div className="coords">
          <div>
            <span className="mono">Office</span>
            <span>Nairobi, Kenya</span>
          </div>
          <div>
            <span className="mono">Contact</span>
            <span>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── 07 Access ───────── */
export function Access() {
  return (
    <section className="cta dark" id="access">
      <div className="bg" aria-hidden="true">
        <img src={IMAGES.moltenCopper} alt="" loading="lazy" />
      </div>
      <div className="frame cta-grid">
        <div>
          <Label n="07">Access</Label>
          <h2 className="rv">
            Trade with people <em>you can verify.</em>
          </h2>
          <p className="sub rv d1">
            We're onboarding a first group of buyers and producers. Tell us who you are and what you trade. Every
            request is reviewed by the desk.
          </p>
        </div>
        <div className="rv d1">
          <AccessForm
            variant="full"
            note="No fees to register interest."
            thanks="A member of the Lynzi desk will review it and contact you to begin onboarding."
          />
        </div>
      </div>
    </section>
  );
}

/* ───────── Footer ───────── */
export function Footer() {
  return (
    <footer>
      <div className="frame">
        <div className="foot">
          <div>
            <div className="wordmark"><Wordmark /></div>
            <div>Physical metals desk · Nairobi, Kenya</div>
          </div>
          <div className="foot-links mono">
            <a href="#commodities">Commodities</a>
            <a href="#compliance">Compliance</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>
        <div className="credits">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Lynzi · lynzi.io. Photography: Nairobi at
          night by Mustafa Omar; Nairobi CBD by Kenny Murgor; open-pit mine by Lj. Filipović; aerial mine site by Ivan
          Bandura; port at night by Rana Kaname, all via{" "}
          <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Unsplash</a>. Copper cathode bundles
          by ChrisFountain,{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Bundles_of_cathode_copper.png" target="_blank" rel="noopener noreferrer">
            Wikimedia Commons
          </a>
          ,{" "}
          <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">
            CC BY-SA 3.0
          </a>
          , cropped and colour-adjusted. Molten copper: photograph by Daniel M. Flanagan, U.S. Geological Survey, used
          with permission from Freeport-McMoRan Inc. Mineral specimens: U.S. Geological Survey, public domain. Specimen
          photos are illustrative and do not depict Lynzi inventory.
        </div>
      </div>
    </footer>
  );
}
