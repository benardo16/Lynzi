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

const ROLE_LABEL = new Map<string, string>(ROLES.map((r) => [r.value, r.long]));
const INTEREST_LABEL = new Map<string, string>(INTERESTS.map((i) => [i.value, i.label]));
const SOURCE_LABEL: Record<string, string> = { hero: "Top of page", access: "Request access section" };

/**
 * The JSON sent to WAITLIST_WEBHOOK_URL. Values are written out in words so the
 * notification email reads cleanly. `_subject` and `_replyto` are Formspree
 * fields (subject line, and the address your Reply button answers); other
 * webhooks just see them as extra keys.
 */
export function toWebhookPayload(req: AccessRequest) {
  const role = ROLE_LABEL.get(req.role) ?? req.role;
  const who = req.company || req.email;
  return {
    _subject: `Lynzi access request: ${role.split(" (")[0]}, ${who}`,
    _replyto: req.email,
    email: req.email,
    company: req.company || "Not given",
    role,
    interested_in: req.interest.map((i) => INTEREST_LABEL.get(i) ?? i).join(", ") || "Not given",
    form: SOURCE_LABEL[req.source] ?? req.source,
    submitted_at: req.submittedAt,
  };
}

/**
 * Forwards a request to WAITLIST_WEBHOOK_URL (a Formspree form endpoint) as JSON.
 * Without that variable set (e.g. local development) it is logged instead.
 */
export async function submitAccessRequest(req: AccessRequest): Promise<AccessResult> {
  const url = process.env.WAITLIST_WEBHOOK_URL;
  const payload = toWebhookPayload(req);
  if (!url) {
    console.info("[lynzi] WAITLIST_WEBHOOK_URL not set; access request:", payload);
    return { ok: true };
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return { ok: true };
  } catch (err) {
    console.error("[lynzi] Failed to forward access request", err);
    return { ok: false, error: "We couldn't send your request. Please try again in a few minutes." };
  }
}
