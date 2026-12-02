import { ArrowRight } from 'lucide-react';

/*
 * Hero. The descriptor "Cryptographic Resilience Platform" is used as a label
 * only, never extended into a capability statement. The headline is candidate
 * copy pending claims review. No quantum timeline, no regulatory date and no
 * offer: the supporting lines are factual statements about the libraries.
 */
export function OmniHero() {
  return (
    <section id="hero" className="relative">
      <div className="omni-container pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-3xl">
          <p className="omni-eyebrow">Cryptographic Resilience Platform</p>

          <h1 className="omni-heading-1 text-fg mb-6">
            Cryptographic threats evolve.
            <br />
            Your infrastructure should too.
          </h1>

          <p className="omni-body-l text-fg max-w-2xl mb-4">
            Post-quantum cryptography, long-lived confidentiality and cryptographic migration.
          </p>

          <p className="text-fg-secondary max-w-2xl mb-10">
            Omnituum develops cryptographic libraries. The core library,{' '}
            <span className="omni-mono">@omnituum/pqc-shared</span>, implements ML-KEM-1024 and
            ML-DSA-65, and its source repository is public.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
            <a href="#contact" className="omni-btn omni-btn-lg omni-btn-primary">
              Contact
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
            <a href="security/" className="omni-btn omni-btn-lg omni-btn-secondary">
              Security and assurance
            </a>
          </div>

          <p className="text-fg-secondary text-sm max-w-2xl">
            Not FIPS-validated. Pre-audit: no outside firm has reviewed Omnituum&apos;s libraries.
          </p>
        </div>
      </div>
    </section>
  );
}
