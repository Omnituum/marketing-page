import { ArrowRight } from 'lucide-react';

/*
 * Approach. Written as intent and design approach, not as a property the
 * software has been shown to have.
 */
const considerations = [
  'Correct primitives can still be combined incorrectly.',
  'Stored data outlives the code that wrote it, so formats need versions.',
  'Hybrid encryption in the browser has its own constraints, such as secure contexts and key storage.',
];

export function WhySection() {
  return (
    <section id="why" className="relative omni-section-continuation">
      {/* Former section id, kept so that existing links still land here. */}
      <span id="promises" aria-hidden="true" />
      <div className="absolute top-0 left-0 right-0 omni-separator-soft" />

      <div className="relative z-10 omni-container omni-container-narrow">
        <div className="text-center mb-10 md:mb-12">
          <span className="omni-eyebrow">Approach</span>
          <h2 className="omni-section-title">
            The hard part isn&apos;t choosing an algorithm
          </h2>
          <p className="omni-section-subtitle">
            Choosing algorithms is the smaller part of the work. The harder part is putting them
            into real systems: how keys are created, how classical and post-quantum secrets are
            combined, how stored formats are versioned, and how systems change without stranding
            data encrypted under an earlier scheme.
          </p>
        </div>

        <div className="omni-card-grid omni-card-grid-2">
          <div className="omni-card rounded-xl p-7 md:p-8">
            <h3 className="omni-card-title mb-5">How Omnituum approaches it</h3>
            <div className="omni-prose">
              <p className="text-fg leading-relaxed">
                Omnituum keeps cryptographic code in shared libraries that applications call, so
                that primitives are not re-implemented in every product.
              </p>
              <p className="text-fg-secondary leading-relaxed">
                The core library, <span className="omni-mono">@omnituum/pqc-shared</span>, uses
                pinned third-party implementations of the primitives. It contains no proprietary
                primitive.
              </p>
            </div>
          </div>

          <div className="omni-card rounded-xl p-7 md:p-8">
            <h3 className="omni-card-title mb-5">What a migration has to account for</h3>
            <ul className="omni-list">
              {considerations.map((item) => (
                <li key={item} className="omni-list-item text-fg">
                  <div className="w-6 h-6 rounded-full bg-subtle border border-line-decorative flex items-center justify-center flex-shrink-0">
                    <ArrowRight className="w-3 h-3 text-accent-icon" aria-hidden="true" />
                  </div>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
