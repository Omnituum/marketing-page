import { Clock, Wrench, Copy } from 'lucide-react';

/*
 * The problem section, reframed from a threat forecast to an engineering
 * problem with a budget attached.
 *
 * "Today's encryption won't survive tomorrow's quantum computers" asks the buyer
 * to accept a prediction before they accept the offer — which §5 of the
 * guardrails explicitly forbids, along with quantum timelines and threat
 * inflation. Harvest-now-decrypt-later is the one exception the guardrails
 * allow, "because it is a present-tense risk about data already in flight and
 * stands on its own", and it is the only threat framing used here.
 *
 * The reasoning now runs off the reader's OWN retention requirement rather than
 * off any date: if something has to stay confidential for thirty years, the
 * interesting question is what protects it in year thirty. No timeline for a
 * cryptographically relevant quantum computer appears anywhere, and no
 * regulatory deadline is asserted — every date in the workspace is unverified
 * against a primary source (GTM-08).
 */
const problems = [
  {
    icon: Clock,
    title: 'Harvest now, decrypt later',
    description:
      'Encrypted traffic can be recorded today and opened whenever the cryptography protecting it stops holding. The deadline is therefore set by how long your data must stay confidential — not by when anything gets invented.',
  },
  {
    icon: Wrench,
    title: 'The cryptography ages faster than the application',
    description:
      'You may need to replace important cryptography long before the systems using it are ready to be rewritten. That is an engineering-budget problem well before it is a cryptography problem.',
  },
  {
    icon: Copy,
    title: 'Every team solves it separately',
    description:
      'Left alone, each product team picks its own primitives, key formats and envelopes. The result is duplicated work, incompatible data, and a migration that has to be done more than once.',
  },
];

/** Data whose confidentiality requirement is measured in decades. */
const LONG_LIVED = [
  'Trade secrets',
  'Health and genomic records',
  'Privileged legal communications',
  'Government and defence data',
  'Identity material',
  'Research and IP',
];

export function ThreatSection() {
  return (
    <section id="threats" className="relative omni-seam omni-section-primary omni-substrate material-noise">
      {/* Section separator top */}
      <div className="absolute top-0 left-0 right-0 omni-separator" />

      <div className="relative z-10 omni-container">
        <div className="omni-section-header">
          <span className="omni-eyebrow">The problem</span>
          <h2 className="omni-section-title">
            The deadline is set by your data, not by the news
          </h2>
          <p className="omni-section-subtitle">
            If information has to remain confidential for ten, twenty or thirty years, the migration
            question arrives long before any particular machine does.
          </p>
        </div>

        <div className="omni-card-grid omni-card-grid-3">
          {problems.map((p, index) => (
            <div
              key={index}
              className="omni-card omni-card-interactive rounded-xl p-6 flex flex-col"
            >
              <div className="omni-card-icon-block omni-card-icon-lg omni-card-icon-round bg-omni-violet/10 border border-omni-violet/20">
                <p.icon className="w-6 h-6 text-omni-violet/80" />
              </div>
              <h3 className="omni-card-title mt-5">{p.title}</h3>
              <p className="omni-card-body flex-grow mt-3">{p.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 max-w-3xl mx-auto text-center">
          <p className="omni-mono text-xs uppercase tracking-widest text-gray-400 mb-5">
            Data with a decades-long confidentiality requirement
          </p>
          <ul className="flex flex-wrap justify-center gap-2.5">
            {LONG_LIVED.map((item) => (
              <li
                key={item}
                className="omni-mono text-xs text-gray-300 px-3 py-2 rounded-lg bg-omni-dark/50 border border-omni-indigo/15"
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
