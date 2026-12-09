import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { NAV_LINKS } from "~/lib/content";
import { useScrollFrame } from "~/lib/hooks";
import { Logo } from "./logo";

/**
 * Turns solid after the top of the page, hides on scroll down, returns on
 * scroll up. On small screens the links move into a menu.
 */
export function Nav() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useScrollFrame(() => {
    const y = window.scrollY;
    setSolid(y > 40);
    if (y > 500 && y > lastY.current + 4) setHidden(true);
    else if (y < lastY.current - 4 || y <= 500) setHidden(false);
    lastY.current = y;
  });

  // Escape closes the menu and returns focus to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`nav${solid || open ? " solid" : ""}${hidden && !open ? " hide" : ""}`}
    >
      <div className="frame">
        <a
          href="#top"
          className="wordmark"
          aria-label="Lynzi home"
          onClick={close}
        >
          <Logo />
        </a>
        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#access" className="btn btn-ghost nav-cta">
          Request access
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-icon" aria-hidden="true">
            <i />
            <i />
          </span>
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Primary"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="frame">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={close}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#access" className="btn btn-solid" onClick={close}>
                  Request access
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
