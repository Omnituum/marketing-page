import { Cpu, Layers, PenLine, Combine } from 'lucide-react';
import { IN_DEVELOPMENT, PACKAGES, VERSIONS_READ } from '../content/site';

const algorithms = [
  {
    icon: Cpu,
    name: 'ML-KEM-1024',
    subtitle: 'Key encapsulation · FIPS 203',
    description: 'The ML-KEM scheme standardized in FIPS 203, parameter set ML-KEM-1024.',
    badge: 'Post-quantum',
  },
  {
    icon: Layers,
    name: 'X25519',
    subtitle: 'Key agreement · RFC 7748',
    description: 'Elliptic-curve Diffie-Hellman key agreement over Curve25519.',
    badge: 'Classical',
  },
  {
    icon: Combine,
    name: 'Hybrid key-wrap',
    subtitle: 'X25519 + ML-KEM · pqc-shared 0.7.1',
    description:
      'In pqc-shared 0.7.1, new hybrid envelopes use the format omnituum.hybrid.v2. Its key-wrap requires both the X25519 secret and the ML-KEM secret to recover a key.',
    badge: 'Hybrid',
  },
  {
    icon: PenLine,
    name: 'ML-DSA-65',
    subtitle: 'Signatures · FIPS 204',
    description: 'The ML-DSA scheme standardized in FIPS 204, parameter set ML-DSA-65.',
    badge: 'Post-quantum',
  },
];

export function TechSection() {
  return (
    <section id="technology" className="relative omni-seam omni-section-primary">
      {/* Former section id, kept so that existing links still land here. */}
      <span id="how-it-works" aria-hidden="true" />
      <div className="relative z-10 omni-container">
        <div className="omni-section-header">
          <span className="omni-eyebrow">Technology</span>
          <h2 className="omni-section-title">Cryptographic libraries</h2>
          <p className="omni-section-subtitle">
            <span className="omni-mono">pqc-shared</span> implements the ML-KEM scheme
            standardized in FIPS 203 (ML-KEM-1024) and the ML-DSA scheme standardized in FIPS 204
            (ML-DSA-65), using pinned third-party implementations of the primitives. It contains
            no proprietary primitive.
          </p>
        </div>

        <div className="omni-card-grid omni-card-grid-4">
          {algorithms.map((algo) => (
            <div key={algo.name} className="omni-card rounded-xl p-6 flex flex-col">
              <div className="flex justify-between mb-5">
                <div className="omni-card-icon-block bg-subtle border border-line-decorative mb-0">
                  <algo.icon className="w-5 h-5 text-accent-icon" aria-hidden="true" />
                </div>
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-surface text-fg-secondary border border-line-decorative h-fit">
                  {algo.badge}
                </span>
              </div>
              <h3 className="omni-spec-value mb-1">{algo.name}</h3>
              <p className="text-fg-secondary text-sm mb-3">{algo.subtitle}</p>
              <p className="omni-card-body flex-grow">{algo.description}</p>
            </div>
          ))}
        </div>

        {/* Package status, by publication state. Publication is not a security
            review, production readiness or support. */}
        <div id="ecosystem" className="mt-20">
          {/* Former section id, kept so that existing links still land here. */}
          <span id="in-use" aria-hidden="true" />
          <h3 className="omni-heading-3 text-fg text-center mb-3">Packages and their status</h3>
          <p className="text-fg-secondary text-sm text-center max-w-2xl mx-auto mb-10">
            Two Omnituum packages are on npm: <span className="omni-mono">pqc-shared</span> and{' '}
            <span className="omni-mono">noise-kyber</span>. The other packages are not published.
            Versions read from npm on {VERSIONS_READ}.
          </p>

          <div className="omni-card-grid omni-card-grid-3">
            {PACKAGES.map((pkg) => (
              <div key={pkg.name} className="omni-card rounded-xl p-6 flex flex-col">
                <p className="text-xs font-medium text-fg-secondary mb-3">
                  {pkg.label}
                  {pkg.version ? ` · version ${pkg.version}` : ''}
                  {pkg.status === 'published' ? ' · pre-audit' : ''}
                </p>
                <h4 className="text-fg font-mono text-sm font-semibold mb-3 break-words">
                  {pkg.href ? (
                    <a
                      href={pkg.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link underline underline-offset-2 hover:text-accent-hover"
                    >
                      {pkg.name}
                    </a>
                  ) : (
                    pkg.name
                  )}
                </h4>
                <p className="omni-card-body flex-grow">{pkg.description}</p>
              </div>
            ))}
          </div>

          <p className="text-fg-secondary text-sm text-center mt-8 max-w-2xl mx-auto">
            In development · not published: {IN_DEVELOPMENT.join(', ')}.
          </p>
          <p className="text-fg-secondary text-sm text-center mt-3 max-w-2xl mx-auto">
            Omnituum&apos;s libraries are pre-audit. No outside firm has reviewed them.
          </p>
        </div>

      </div>
    </section>
  );
}
