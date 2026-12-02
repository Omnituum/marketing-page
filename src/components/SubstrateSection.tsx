import { Check, X, Layers } from 'lucide-react';

const isItems = [
  'A cryptographic security layer (not an app, not a network)',
  'Focused on post-quantum encryption primitives',
  'Designed for browser-native and embedded environments',
  'Intended for systems with long confidentiality requirements',
];

const isNotItems = [
  'Not a messaging platform',
  'Not a key custody service',
  'Not an identity provider',
  'Not a protocol or blockchain',
  'Not a turnkey product',
];

const boundaryLayers = [
  {
    label: 'Applications / UX / Governance',
    color: 'text-fg-secondary',
    bgClass: 'bg-surface',
    borderClass: 'border border-line-decorative',
    weight: 'light'
  },
  {
    label: 'Loggie',
    sublabel: '(identity, messaging, truth anchoring)',
    color: 'text-fg',
    bgClass: 'bg-surface',
    borderClass: 'border border-line-decorative',
    weight: 'medium'
  },
  {
    label: 'Omnituum',
    sublabel: '(cryptographic security layer)',
    color: 'text-fg',
    highlight: true,
    bgClass: 'bg-subtle',
    borderClass: 'border border-line-input',
    weight: 'heavy'
  },
  {
    label: 'Open Standards',
    sublabel: '(ML-KEM, ML-DSA, X25519, AEADs)',
    color: 'text-fg-secondary',
    bgClass: 'bg-surface',
    borderClass: 'border border-line-decorative',
    weight: 'foundation'
  },
];

export function SubstrateSection() {
  return (
    <section id="substrate" className="relative omni-section-continuation bg-canvas">
      <div className="relative z-10 omni-container">
        {/* Section header with eyebrow */}
        <div className="omni-section-header">
          <span className="omni-eyebrow">Scope &amp; Boundaries</span>
          <h2 className="omni-section-title">
            What Omnituum is (and isn&apos;t)
          </h2>
          <p className="omni-section-subtitle">
            Omnituum provides cryptographic primitives. Products, workflows, governance, and
            deployments are intentionally layered above it.
          </p>
        </div>

        {/* Is / Is Not grid with equal visual weight */}
        <div className="omni-card-grid omni-card-grid-2 mb-16">
          {/* What Omnituum IS */}
          <div className="omni-card omni-card-interactive rounded-xl p-7">
            <div className="omni-card-header mb-6">
              <div className="omni-card-icon omni-card-icon-round bg-subtle border border-line-decorative">
                <Check className="w-4 h-4 text-fg-secondary" />
              </div>
              <h3 className="omni-card-title mb-0">What Omnituum Is</h3>
            </div>
            <ul className="omni-list">
              {isItems.map((item, index) => (
                <li key={index} className="omni-list-item text-fg">
                  <Check className="w-4 h-4 text-fg-secondary omni-list-icon" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What Omnituum IS NOT */}
          <div className="omni-card omni-card-interactive rounded-xl p-7">
            <div className="omni-card-header mb-6">
              <div className="omni-card-icon omni-card-icon-round bg-subtle border border-line-decorative">
                <X className="w-4 h-4 text-fg-secondary" />
              </div>
              <h3 className="omni-card-title mb-0">What Omnituum Is Not</h3>
            </div>
            <ul className="omni-list">
              {isNotItems.map((item, index) => (
                <li key={index} className="omni-list-item text-fg-secondary">
                  <X className="w-4 h-4 text-fg-secondary omni-list-icon" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* System Boundaries - reduced container dominance, increased breathing room */}
        <div className="rounded-2xl p-10 md:p-14 mb-16 border border-line-decorative">
          <h3 className="text-lg font-semibold text-fg mb-10 text-center tracking-wide">System Boundaries</h3>
          <div className="max-w-xl mx-auto space-y-4">
            {boundaryLayers.map((layer, index) => (
              <div
                key={index}
                className={`flex items-center justify-center rounded-xl text-center transition-colors
                  ${layer.bgClass} ${layer.borderClass}
                  ${layer.highlight
                    ? 'py-6 px-6'
                    : layer.weight === 'medium'
                      ? 'py-4 px-5'
                      : 'py-3.5 px-5'
                  }`}
              >
                <div className="flex items-center gap-2.5 flex-wrap justify-center">
                  {layer.highlight && <Layers className="w-5 h-5 text-accent-icon" />}
                  <span className={`${layer.highlight ? 'font-semibold text-lg' : layer.weight === 'medium' ? 'font-semibold' : 'font-medium'} ${layer.color}`}>
                    {layer.label}
                  </span>
                  {layer.sublabel && (
                    <span className="text-sm text-fg-secondary">
                      {layer.sublabel}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clarifying explanation */}
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <p className="text-fg text-lg leading-relaxed">
            <span className="text-fg font-medium">Omnituum is the cryptographic substrate.</span>{' '}
            Loggie is a system built on top of it for durable identity, messaging, and verification.
          </p>
          <p className="text-fg-secondary">
            Loggie is where composition, governance, and meaning live. Omnituum deliberately stops at cryptography.
          </p>
        </div>
      </div>
    </section>
  );
}
