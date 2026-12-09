import { useRef, useState } from "react";

import { NAV_LINKS } from "~/lib/content";
import { useScrollFrame } from "~/lib/hooks";

export function Wordmark() {
  return (
    <>
      <i />
      LYNZI
    </>
  );
}

/** Turns solid after the top of the page, hides on scroll down, returns on scroll up. */
export function Nav() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useScrollFrame(() => {
    const y = window.scrollY;
    setSolid(y > 40);
    if (y > 500 && y > lastY.current + 4) setHidden(true);
    else if (y < lastY.current - 4 || y <= 500) setHidden(false);
    lastY.current = y;
  });

  return (
    <header className={`nav${solid ? " solid" : ""}${hidden ? " hide" : ""}`}>
      <div className="frame">
        <a href="#top" className="wordmark" aria-label="Lynzi home">
          <Wordmark />
        </a>
        <nav className="nav-links mono" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#access" className="btn-line mono">
          Request access <span aria-hidden="true">→</span>
        </a>
      </div>
    </header>
  );
}
