import { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { submitContact } from '../lib/submitContact';
import { CONTACT_EMAIL } from '../content/site';

/*
 * The business-inquiry form, adapted (December 2026) from a reviewed form
 * component; the introducing commit names the exact source revision. The
 * submit flow, honeypot and fail-closed behaviour are unchanged; the copy
 * and styling are Omnituum's.
 *
 * It posts to this site's own /api/contact function, which forwards the
 * submission to our inbox by ordinary email. No encryption wording may appear
 * anywhere on this form: it is separate from Omnituum's cryptographic
 * libraries and does not use them.
 *
 * Fail-closed: on any error the form says nothing was sent, and nothing was.
 */
export function ContactForm({ onSuccess }: { onSuccess?: () => void } = {}) {
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  // Bot bait. A real person never fills this in; the function treats any
  // submission that carries a value as a bot.
  const [trap, setTrap] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const fallback = `That did not send. Try again, or email ${CONTACT_EMAIL}.`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitContact({ email, note }, trap);
      if (result.ok) {
        setIsSubmitted(true);
        onSuccess?.();
      } else {
        setSubmitError(result.error || fallback);
      }
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : fallback);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="omni-form-card" role="status">
        <p className="flex items-center justify-center gap-2.5 text-fg font-medium">
          <Check className="w-5 h-5 shrink-0 text-link" aria-hidden="true" />
          Sent.
        </p>
        <p className="mt-3 text-sm text-fg-secondary leading-relaxed">
          Your inquiry was forwarded to our inbox. We read everything that comes in and reply when
          there is something to answer. No mailing list, no newsletter.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="omni-form-card relative text-left">
      <label htmlFor="contact-email" className="block text-sm font-medium text-fg mb-2">
        Your work email
      </label>
      <input
        id="contact-email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        className="omni-input"
      />

      <label htmlFor="contact-note" className="block text-sm font-medium text-fg mt-5 mb-2">
        How can we help? <span className="font-normal text-fg-secondary">(optional)</span>
      </label>
      <textarea
        id="contact-note"
        rows={4}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Tell us about your organization, technical requirements or area of interest."
        className="omni-input resize-y"
      />

      {submitError ? (
        <p role="alert" className="mt-4 text-sm text-error">
          {submitError}
        </p>
      ) : null}

      {/* Honeypot. Off-screen rather than display:none so naive bots still see it;
          hidden from assistive tech and skipped by the keyboard. */}
      <div aria-hidden="true" className="absolute w-px h-px -left-[9999px] overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting || !email}
        className="omni-btn omni-btn-primary w-full mt-6 justify-center"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          'Connect with Omnituum'
        )}
      </button>
    </form>
  );
}
