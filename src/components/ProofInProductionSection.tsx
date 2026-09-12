import { ArrowUpRight } from 'lucide-react';

/*
 * Loggie as a case study rather than a "powered by" footnote.
 *
 * This answers the objection every technical buyer raises and no architecture
 * diagram can: has anyone actually built something with this? The three
 * dependencies below are verifiable in public manifests, which is why they are
 * named individually instead of as a vague integration claim:
 *
 *   products/loggie-app/package.json  -> @omnituum/pqc-shared, @omnituum/noise-kyber
 *   sdk/loggie-sdk package manifests  -> @omnituum/pqc-shared, @omnituum/envelope-registry
 *
 * What is deliberately NOT claimed: version parity. Loggie's app currently
 * resolves pqc-shared ^0.4.0 while the SDK is on ^0.7.0 and npm serves 0.7.1
 * (the PQC-12 fan-out). Saying "built on the current release" would be false.
 * Loggie is also itself a public beta on a test network, so it is described as
 * a working integration, never as a production reference or a customer logo.
 */
const INTEGRATIONS = [
  {
    pkg: '@omnituum/pqc-shared',
    role: 'Browser-derived identities, hybrid encryption and local file sealing.',
  },
  {
    pkg: '@omnituum/noise-kyber',
    role: 'Device pairing — a Noise XX handshake with a hybrid KEM and QR binding.',
  },
  {
    pkg: '@omnituum/envelope-registry',
    role: 'The wire formats its encrypted objects are written in.',
  },
];

export function ProofInProductionSection() {
  return (
    <section id="in-use" className="relative omni-seam omni-section-primary bg-omni-black">
      <div className="absolute top-0 left-0 right-0 omni-separator" />

      <div className="relative z-10 omni-container">
        <div className="omni-section-header">
          <span className="omni-eyebrow">Already integrated</span>
          <h2 className="omni-section-title">Not a slide deck. A running application.</h2>
          <p className="omni-section-subtitle">
            Loggie is a consumer product built on this substrate — browser-derived identities,
            encrypted files, sealing on the device and post-quantum key material, all on the same
            packages published here.
          </p>
        </div>

        <div className="omni-card rounded-xl p-7 md:p-9 max-w-3xl mx-auto">
          <dl className="space-y-5">
            {INTEGRATIONS.map((i) => (
              <div key={i.pkg} className="sm:flex sm:gap-6">
                <dt className="omni-mono text-xs text-omni-teal sm:w-64 sm:shrink-0 sm:pt-0.5 break-words">
                  {i.pkg}
                </dt>
                <dd className="text-sm text-gray-400 leading-relaxed mt-1 sm:mt-0">{i.role}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 pt-6 border-t border-omni-indigo/10">
            <a
              href="https://loggielabs.com"
              className="inline-flex items-center gap-1.5 text-sm text-omni-violet hover:text-white transition-colors"
            >
              See what Loggie built with it
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <p className="text-gray-400 text-xs mt-4 leading-relaxed">
              Loggie is itself a public beta running on a test network, and it does not pin the
              current release of every package. It is a working integration, not a production
              reference.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
