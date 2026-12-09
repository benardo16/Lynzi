import { CLOCKS, DESK_BAR, IMAGES } from "~/lib/content";
import { useClock } from "~/lib/hooks";
import { AccessForm } from "./access-form";

const delay = (s: number) => ({ animationDelay: `${s}s` });

function Clock({ code, tz }: { code: string; tz: string }) {
  const time = useClock(tz);
  return (
    <span>
      {code}
      <b>{time}</b>
    </span>
  );
}

export function Hero() {
  return (
    <section className="hero dark" id="top">
      <div className="hero-img">
        <img
          src={IMAGES.hero}
          alt="Nairobi skyline at night with the Kenyatta International Convention Centre reflected in water"
          fetchPriority="high"
        />
      </div>

      <div className="frame hero-body">
        <div className="label mono fade-late" style={delay(0.5)}>
          <b>●</b> Physical metals desk · Nairobi
        </div>
        <h1>
          <span className="line"><span style={delay(0.25)}>Copper &amp; 3T,</span></span>
          <span className="line"><span style={delay(0.38)}>traded on</span></span>
          <span className="line"><span style={delay(0.51)}><em>verified ground.</em></span></span>
        </h1>
        <div className="hero-row">
          <p className="lede fade-late" style={delay(0.9)}>
            Lynzi connects vetted producers of copper cathode, tin, tantalum and tungsten with refiners,
            smelters and industrial buyers, with every lot documented from mine to vessel.
          </p>
          <div className="fade-late" style={delay(1.05)}>
            <AccessForm
              variant="compact"
              note="We're onboarding a first group of counterparties."
              thanks="A member of the Lynzi desk will contact you to begin onboarding."
            />
          </div>
        </div>
      </div>

      <div className="deskbar fade-late" style={delay(1.3)}>
        <div className="frame mono">
          {DESK_BAR.map((d) => (
            <div className="cell" key={d.sym}>
              <span>{d.sym}</span>
              <span>{d.name}</span>
            </div>
          ))}
          <div className="clocks" aria-label="Market times">
            {CLOCKS.map((c) => (
              <Clock key={c.code} code={c.code} tz={c.tz} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
