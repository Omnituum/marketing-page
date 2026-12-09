/**
 * Plain contact-form submission to this site's own /api/contact Pages
 * Function, which forwards it by email (Resend). Same-origin, no third-party
 * endpoint in the browser.
 *
 * Ported verbatim (December 2026) from a reviewed contact implementation;
 * the introducing commit names the exact source revision. Only the error
 * copy and these repo-specific comments differ.
 *
 * Fail-closed rule: on any failure the caller gets ok:false and must say
 * nothing was sent. No alternative transport, no retry that hides an error.
 */

export interface ContactFormData {
  email: string;
  note: string;
}

export interface SubmitResult {
  ok: boolean;
  error?: string;
}

const FAILED =
  'That did not send — nothing was submitted. Try again, or email contact@omnituum.com.';

export async function submitContact(
  data: ContactFormData,
  honeypot?: string,
): Promise<SubmitResult> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: data.email, note: data.note, hp: honeypot ?? '' }),
    });
    const body = (await res.json().catch(() => null)) as SubmitResult | null;
    if (res.ok && body?.ok) return { ok: true };
    return { ok: false, error: body?.error || FAILED };
  } catch {
    return { ok: false, error: FAILED };
  }
}
