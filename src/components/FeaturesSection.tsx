import { Cloud, Globe, Layers, Code } from 'lucide-react';

const features = [
  {
    icon: Cloud,
    title: 'Zero Infrastructure',
    description: 'The browser core needs no servers or cloud dependencies. Two Omnituum packages are on npm: pqc-shared and noise-kyber. The other packages are not published.',
  },
  {
    icon: Globe,
    title: 'Browser Native',
    description: 'Pure JavaScript. Runs in any modern browser served over HTTPS or localhost — the vault and file APIs require a secure context.',
  },
  {
    icon: Layers,
    title: 'Hybrid Security',
    description: 'Classical and post-quantum algorithms combined.',
  },
  {
    icon: Code,
    title: 'Open Core',
    description: 'The core substrate and envelope formats are public on GitHub and npm. The server-side and device packages are not published yet.',
  },
];

export function FeaturesSection() {
  return (
    <section id="how-it-works" className="relative omni-seam omni-section-primary omni-substrate material-noise">

      <div className="relative z-10 omni-container">
        {/* Section header with eyebrow */}
        <div className="omni-section-header">
          <span className="omni-eyebrow">Features</span>
          <h2 className="omni-section-title">
            Built for the modern web
          </h2>
          <p className="omni-section-subtitle">
            Post-quantum security without the complexity.
          </p>
        </div>

        {/* Feature cards - equal heights, centered content */}
        <div className="omni-card-grid omni-card-grid-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="omni-card omni-card-interactive rounded-xl p-6 text-center flex flex-col"
            >
              <div className="omni-card-icon-block omni-card-icon-lg omni-card-icon-round bg-omni-teal/10 border border-omni-teal/20 mx-auto">
                <feature.icon className="w-6 h-6 text-omni-teal" />
              </div>
              <h3 className="omni-card-title">{feature.title}</h3>
              <p className="omni-card-body flex-grow">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
