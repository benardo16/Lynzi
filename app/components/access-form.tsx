import { useEffect, useRef } from "react";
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
      <div className="thanks" role="status">
        <h3>Request received.</h3>
        <p>{thanks}</p>
      </div>
    );
  }

  const message = result && !result.ok ? result.error : busy ? "Sending…" : note;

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
    <fetcher.Form method="post" className={variant === "compact" ? "access" : undefined} noValidate>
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
          <span className="sep" aria-hidden="true" />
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
            <label className="mono" htmlFor="f-email">Work email</label>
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
            <label className="mono" htmlFor="f-co">Company</label>
            <input id="f-co" type="text" name="company" autoComplete="organization" />
          </div>
          <div className="fld">
            <label className="mono" htmlFor="f-role">I am a</label>
            <select id="f-role" name="role" defaultValue="buyer">
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.long}
                </option>
              ))}
            </select>
          </div>
          <fieldset className="fld" style={{ borderBottom: 0 }}>
            <legend className="mono legend">Interested in</legend>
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

      <button type="submit" className="submit" disabled={busy}>
        Request access <span className="arr" aria-hidden="true">→</span>
      </button>
      <p className={`form-msg${result && !result.ok ? " err" : ""}`} aria-live="polite">
        {message}
      </p>
    </fetcher.Form>
  );
}
