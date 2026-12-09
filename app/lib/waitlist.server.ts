import { INTERESTS, ROLES } from "./content";

export type AccessRequest = {
  email: string;
  company: string;
  role: string;
  interest: string[];
  source: string;
  submittedAt: string;
};

export type AccessResult =
  | { ok: true }
  | { ok: false; error: string; field?: "email" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const roleValues = new Set<string>(ROLES.map((r) => r.value));
const interestValues = new Set<string>(INTERESTS.map((i) => i.value));

export function parseAccessRequest(form: FormData): AccessRequest | AccessResult {
  // Honeypot: real people never fill this hidden field.
  if (String(form.get("website") ?? "").trim()) return { ok: true };

  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { ok: false, error: "Please enter a valid work email.", field: "email" };
  }

  const role = String(form.get("role") ?? "");
  return {
    email,
    company: String(form.get("company") ?? "").trim().slice(0, 200),
    role: roleValues.has(role) ? role : "other",
    interest: form
      .getAll("interest")
      .map(String)
      .filter((v) => interestValues.has(v)),
    source: String(form.get("source") ?? "unknown").slice(0, 40),
    submittedAt: new Date().toISOString(),
  };
}

/**
 * Forwards a request to WAITLIST_WEBHOOK_URL as JSON.
 * Without that variable set (e.g. local development) it is logged instead.
 */
export async function submitAccessRequest(req: AccessRequest): Promise<AccessResult> {
  const url = process.env.WAITLIST_WEBHOOK_URL;
  if (!url) {
    console.info("[lynzi] WAITLIST_WEBHOOK_URL not set; access request:", req);
    return { ok: true };
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(req),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return { ok: true };
  } catch (err) {
    console.error("[lynzi] Failed to forward access request", err);
    return { ok: false, error: "Something went wrong. Please try again or email desk@lynzi.io." };
  }
}
