import { KeyRound, Award, Eye } from 'lucide-react';

const trustPoints = [
  {
    icon: KeyRound,
    title: 'Browser identities',
    description: 'Browser identities are generated and stored on your device.',
  },
  {
    icon: Award,
    title: 'Open Standards',
    description: 'Implements the ML-KEM scheme standardized in FIPS 203, combined with X25519.',
  },
  {
    icon: Eye,
    title: 'Public source code',
    description: 'Source code for pqc-shared, envelope-registry, secure-intake-client and secure-intake-cloudflare is public on GitHub. Omnituum\'s libraries are pre-audit. No outside firm has reviewed them.',
  },
];

export function TrustSection() {
  return (
    <section id="trust" className="relative omni-seam omni-section-primary bg-omni-black">
      <div className="relative z-10 omni-container">
        {/* Section header with eyebrow */}
        <div className="omni-section-header">
          <span className="omni-eyebrow">Trust Model</span>
          <h2 className="omni-section-title">
            Trust model
          </h2>
        </div>

        {/* Trust point cards - equal heights, centered content */}
        <div className="omni-card-grid omni-card-grid-3">
          {trustPoints.map((point, index) => (
            <div
              key={index}
              className="omni-card omni-card-interactive rounded-xl p-6 text-center flex flex-col"
            >
              <div className="omni-card-icon-block omni-card-icon-lg omni-card-icon-round bg-omni-violet/10 border border-omni-violet/20 mx-auto">
                <point.icon className="w-6 h-6 text-omni-violet" />
              </div>
              <h3 className="omni-card-title">{point.title}</h3>
              <p className="omni-card-body flex-grow">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
