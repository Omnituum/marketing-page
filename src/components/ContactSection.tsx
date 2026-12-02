import { useState } from 'react';
import { Mail } from 'lucide-react';
import { CONTACT_EMAIL, EMAIL_NOTICE } from '../content/site';

/*
 * General business inquiries: an ordinary mailto link with the address shown
 * as text. No form, no attachment, no third-party service and no analytics.
 * Nothing is sent by the website itself.
 */
export function ContactSection({ legacyAnchors = false }: { legacyAnchors?: boolean }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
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
            {copied ? 'Copied' : ''}
          </span>
        </p>

        <p className="text-fg max-w-xl mx-auto mt-6 leading-relaxed">{EMAIL_NOTICE}</p>
        <p className="text-fg-secondary text-sm max-w-xl mx-auto mt-4 leading-relaxed">
          Messages to this address are ordinary email. The website application contains no inquiry
          forms or analytics integration.
        </p>
      </div>
    </section>
  );
}
