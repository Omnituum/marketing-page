import { ArrowRight } from 'lucide-react';
import { useRequestAccess } from '../context/RequestAccessContext';

/*
 * The hero leads with the migration problem, not the cryptography.
 *
 * This is not a style preference — it is what CLAIM_GUARDRAILS.md §5 already
 * requires: "Lead with migration work, not quantum-computer predictions. The
 * buyer is answering an audit question, a payer questionnaire, a cyber-insurance
 * renewal, or a board risk question — not making a bet about when a
 * cryptographically relevant quantum computer arrives."
 *
 * The previous hero opened on "Post-Quantum Security, Built for the Web", which
 * describes the implementation and leaves a security architect to work out for
 * themselves which budget line it comes out of. ML-KEM-1024 and ML-DSA-65 are
 * still here — as the proof strip underneath, which is what they are.
 *
 * No quantum timeline, no "Q-Day", no threat inflation and no regulatory date:
 * every date in the workspace is unverified against a primary source (GTM-08).
 */
export function OmniHero() {
  const { handleRequestAccessClick } = useRequestAccess();

  // V1 brand: no background animation, no text scramble and no colour-blended
  // text (only the logo mark carries colour transitions; motion is not
  // required). The headline uses the heading-1 style (Inter 600).
  return (
    <section id="hero" className="relative">
      <div className="omni-container pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-3xl">
          <p className="omni-eyebrow">
            A migration layer, not another security vendor
          </p>

          <h1 className="omni-heading-1 text-fg mb-6">
            Add post-quantum protection
            <br />
            without rebuilding your app
          </h1>

          <p className="omni-body-l text-fg max-w-2xl mb-4">
            Omnituum gives engineering teams a hybrid cryptographic layer for protecting sensitive
            data, browser identities and system-to-system communication with both classical and
            post-quantum cryptography.
          </p>

          <p className="text-fg-secondary max-w-2xl mb-10">
            Begin the transition on the systems that need it now, without waiting for the rest of
            your stack to be rewritten.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
            <button type="button" onClick={handleRequestAccessClick} className="omni-btn omni-btn-lg omni-btn-primary">
              Contact
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
            <a href="#technology" className="omni-btn omni-btn-lg omni-btn-secondary">
              See the architecture
            </a>
          </div>

          {/* The algorithms, demoted to what they actually are: proof that the
              claim above rests on standardized primitives. */}
          <div className="omni-chip flex-wrap">
            <span className="omni-mono text-fg">
              X25519 + ML-KEM-1024 · ML-DSA-65 · browser and server
            </span>
          </div>
          <p className="omni-eyebrow mt-3 mb-0">
            Standardized in FIPS 203/204 — not FIPS-validated · pre-audit
          </p>

          <div className="flex flex-wrap items-center gap-6 mt-8">
            <a
              href="https://github.com/omnituum/pqc-shared"
              target="_blank"
              rel="noopener noreferrer"
              className="omni-label text-link underline underline-offset-2 hover:text-accent-hover"
            >
              GitHub
            </a>
            <a
              href="https://www.npmjs.com/package/@omnituum/pqc-shared"
              target="_blank"
              rel="noopener noreferrer"
              className="omni-label text-link underline underline-offset-2 hover:text-accent-hover"
            >
              npm
            </a>
            <span className="omni-chip omni-mono">
              v0.7.1
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
