import { useRef, useState } from 'react';
import { Mail } from 'lucide-react';
import { CONTACT_EMAIL, EMAIL_NOTICE } from '../content/site';

/*
 * General business inquiries: an ordinary mailto link with the address shown
 * as text. No form, no attachment and no third-party service in this section;
 * it sends nothing itself. Site-wide visit measurement is Cloudflare Web
 * Analytics, which Cloudflare adds to the served pages; it is not part of the build.
 */
export function ContactSection({ legacyAnchors = false }: { legacyAnchors?: boolean }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<number | undefined>(undefined);

  // Success clears itself; a failure stays until the next attempt, so that it
  // is not missed. Both are announced through the polite status region.
  const copy = async () => {
    window.clearTimeout(timer.current);
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setStatus('copied');
      timer.current = window.setTimeout(() => setStatus('idle'), 2000);
    } catch {
      setStatus('failed');
    }
  };

  return (
    <section id="contact" className="relative omni-seam omni-section-chapter">
      {legacyAnchors && (
        <>
          {/* Former anchors of the removed access form, kept so that existing
              links still land on the contact path. */}
          <span id="pilot" aria-hidden="true" />
          <span id="request-access" aria-hidden="true" />
        </>
      )}
      <div className="omni-container omni-container-narrow text-center">
        <span className="omni-eyebrow">Contact</span>
        <h2 className="omni-section-title">General business inquiries</h2>

        <p className="mt-6">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 omni-mono text-lg text-link underline underline-offset-4 hover:text-accent-hover break-all"
          >
            <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
            {CONTACT_EMAIL}
          </a>
        </p>

        <p className="mt-4">
          <button type="button" onClick={copy} className="omni-btn omni-btn-tertiary">
            Copy address
          </button>
          <span role="status" aria-live="polite" className="ml-2 text-sm text-fg-secondary">
            {status === 'copied' ? 'Copied' : status === 'failed' ? 'Could not copy. Select the address above to copy it.' : ''}
          </span>
        </p>

        <p className="text-fg max-w-xl mx-auto mt-6 leading-relaxed">{EMAIL_NOTICE}</p>
        <p className="text-fg-secondary text-sm max-w-xl mx-auto mt-4 leading-relaxed">
          Messages to this address are ordinary email. The site has no inquiry forms. Visits are
          measured with Cloudflare Web Analytics.
        </p>
      </div>
    </section>
  );
}
