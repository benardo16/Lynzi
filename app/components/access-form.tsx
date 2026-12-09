import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useFetcher } from "react-router";

import { INTERESTS, ROLES } from "~/lib/content";

type Result = { ok: true } | { ok: false; error: string; field?: "email" };

type Props = {
  /** "compact": email + role in one line (hero). "full": labelled fields (bottom section). */
  variant: "compact" | "full";
  note: string;
  thanks: string;
};

export function AccessForm({ variant, note, thanks }: Props) {
  const fetcher = useFetcher<Result>();
  const emailRef = useRef<HTMLInputElement>(null);
  const busy = fetcher.state !== "idle";
  const result = fetcher.data;
  const emailError = result && !result.ok && result.field === "email";

  useEffect(() => {
    if (emailError) emailRef.current?.focus();
  }, [emailError, result]);

  if (result?.ok) {
    return (
      <motion.div
        className="thanks"
        role="status"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <h3>Request received</h3>
        <p>{thanks}</p>
      </motion.div>
    );
  }

  const message = result && !result.ok ? result.error : note;

  const honeypot = (
    <input
      type="text"
      name="website"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
    />
  );

  return (
    <fetcher.Form method="post" className={variant === "compact" ? "access" : "access-full"} noValidate>
      <input type="hidden" name="source" value={variant === "compact" ? "hero" : "access"} />
      {honeypot}

      {variant === "compact" ? (
        <div className={`row${emailError ? " bad" : ""}`}>
          <input
            ref={emailRef}
            type="email"
            name="email"
            placeholder="Work email"
            autoComplete="email"
            aria-label="Work email"
            aria-invalid={emailError || undefined}
            required
          />
          <select name="role" aria-label="I am a" defaultValue="buyer">
            {ROLES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.short}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <div className="fields">
          <div className={`fld${emailError ? " bad" : ""}`}>
            <label htmlFor="f-email">Work email</label>
            <input
              ref={emailRef}
              id="f-email"
              type="email"
              name="email"
              autoComplete="email"
              aria-invalid={emailError || undefined}
              required
            />
          </div>
          <div className="fld">
            <label htmlFor="f-co">Company</label>
            <input id="f-co" type="text" name="company" autoComplete="organization" />
          </div>
          <fieldset className="fld">
            <legend className="legend">I am</legend>
            <div className="roles">
              {ROLES.map((r) => (
                <label key={r.value} className="role-opt">
                  <input type="radio" name="role" value={r.value} defaultChecked={r.value === "buyer"} />
                  <span className="role-dot" aria-hidden="true" />
                  <span className="role-tx">
                    <strong>{r.short}</strong>
                    <span>{r.desc}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="fld">
            <legend className="legend">Interested in</legend>
            <div className="chips">
              {INTERESTS.map((i) => (
                <label key={i.value}>
                  <input type="checkbox" name="interest" value={i.value} defaultChecked={i.value === "copper"} />
                  <span>{i.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      )}

      <button type="submit" className="btn btn-solid submit" disabled={busy}>
        {busy ? "Sending request" : "Request access"}
      </button>
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={message}
          className={`form-msg${result && !result.ok ? " err" : ""}`}
          aria-live="polite"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25 }}
        >
          {message}
        </motion.p>
      </AnimatePresence>
    </fetcher.Form>
  );
}
