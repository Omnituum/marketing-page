import { Clock, Wrench, Copy } from 'lucide-react';

/*
 * The problem. The only threat framing is the conditional statement in the
 * subtitle, used exactly as worded in the claims register. No quantum
 * timeline, no regulatory date, no statistic and no sector.
 */
const problems = [
  {
    icon: Clock,
    title: 'Confidentiality is measured in years',
    description:
      'The period that matters is how long the data must stay confidential. That is set by the data and the people responsible for it, not by a forecast.',
  },
  {
    icon: Wrench,
    title: 'Cryptography ages faster than applications',
    description:
      'Cryptography can need replacing well before the systems that use it are due to be rewritten. Migration is an engineering problem as much as a cryptographic one.',
  },
  {
    icon: Copy,
    title: 'Separate answers to the same problem',
    description:
      'When each team chooses its own primitives, key formats and envelopes, the result is duplicated work, incompatible data and migrations that have to be repeated.',
  },
];

/** Kinds of data whose confidentiality requirement can last decades. */
const LONG_LIVED = [
  'Personal records',
  'Privileged communications',
  'Trade secrets and research',
  'Identity material',
  'Long-term archives and backups',
];

export function ThreatSection() {
  return (
    <section id="threats" className="relative omni-seam omni-section-primary">
      {/* Former section id, kept so that existing links still land here. */}
      <span id="use-cases" aria-hidden="true" />
      <div className="relative z-10 omni-container">
        <div className="omni-section-header">
          <span className="omni-eyebrow">The problem</span>
          <h2 className="omni-section-title">
            Confidentiality that has to outlast the cryptography
          </h2>
          <p className="omni-section-subtitle">
            Data encrypted today can be recorded today and decrypted later if the algorithm
            protecting its key exchange is broken. How much that matters depends on how long the
            data must stay confidential.
          </p>
        </div>

        <div className="omni-card-grid omni-card-grid-3">
          {problems.map((p) => (
            <div key={p.title} className="omni-card rounded-xl p-6 flex flex-col">
              <div className="omni-card-icon-block omni-card-icon-lg omni-card-icon-round bg-subtle border border-line-decorative">
                <p.icon className="w-6 h-6 text-accent-icon" aria-hidden="true" />
              </div>
              <h3 className="omni-card-title mt-5">{p.title}</h3>
              <p className="omni-card-body flex-grow mt-3">{p.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 max-w-3xl mx-auto text-center">
          <p className="omni-mono text-xs uppercase tracking-widest text-fg-secondary mb-5">
            Data that can need to stay confidential for decades
          </p>
          <ul className="flex flex-wrap justify-center gap-2.5">
            {LONG_LIVED.map((item) => (
              <li
                key={item}
                className="omni-mono text-xs text-fg px-3 py-2 rounded-lg bg-surface border border-line-decorative"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
