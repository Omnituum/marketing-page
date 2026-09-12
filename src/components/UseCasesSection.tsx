import { HeartPulse, Scale, Landmark, Building2, Boxes } from 'lucide-react';

/*
 * Vertical use cases, framed by CONFIDENTIALITY HORIZON rather than by
 * compliance regime.
 *
 * That distinction is load-bearing. Naming HIPAA, GLBA, CJIS or FedRAMP here
 * would imply a certification Omnituum does not hold and would violate
 * guardrail §1 and §3 — the copy lint fails the build on any of those words.
 * What is defensible is the observation a buyer already accepts: some data has
 * to stay confidential for longer than the cryptography currently protecting it
 * can be trusted to last.
 *
 * Each entry names a data type and an engineering outcome, never a regulatory
 * one, and none of them asserts what any regulation requires of that sector.
 */
const useCases = [
  {
    icon: HeartPulse,
    sector: 'Healthcare and research',
    body: 'Records, genomic data and research material that stay sensitive for decades — protected without routing patient keys or plaintext through another vendor.',
  },
  {
    icon: Scale,
    sector: 'Legal',
    body: 'Privileged documents and communications whose confidentiality has to outlast whichever encryption standard is current when they are written.',
  },
  {
    icon: Landmark,
    sector: 'Finance',
    body: 'Hybrid protection introduced into sensitive workflows while keys stay under the operational control and KMS you already run.',
  },
  {
    icon: Building2,
    sector: 'Government and critical infrastructure',
    body: 'Modernize the cryptography in long-lived systems without replacing the application or introducing a new custody boundary.',
  },
  {
    icon: Boxes,
    sector: 'SaaS and platform teams',
    body: 'Add hybrid post-quantum encryption to your own product instead of building, reviewing and maintaining a cryptographic stack in-house.',
  },
];

export function UseCasesSection() {
  return (
    <section id="use-cases" className="relative omni-seam omni-section-primary omni-substrate material-noise">
      <div className="absolute top-0 left-0 right-0 omni-separator" />

      <div className="relative z-10 omni-container">
        <div className="omni-section-header">
          <span className="omni-eyebrow">Where it matters first</span>
          <h2 className="omni-section-title">
            Start where the data outlives the cryptography
          </h2>
          <p className="omni-section-subtitle">
            The transition is most urgent wherever confidentiality has to hold for longer than
            today&rsquo;s algorithms can be relied on — which is a question about your retention
            requirements, not about a prediction.
          </p>
        </div>

        <div className="omni-card-grid omni-card-grid-3">
          {useCases.map((u) => (
            <div key={u.sector} className="omni-card omni-card-interactive rounded-xl p-6 flex flex-col">
              <div className="omni-card-icon-block bg-omni-indigo/10 border border-omni-indigo/20">
                <u.icon className="w-5 h-5 text-omni-indigo" />
              </div>
              <h3 className="omni-card-title mt-5">{u.sector}</h3>
              <p className="omni-card-body flex-grow mt-3">{u.body}</p>
            </div>
          ))}
        </div>

        <p className="text-gray-400 text-sm text-center mt-10 max-w-2xl mx-auto leading-relaxed">
          Omnituum implements NIST-standardized algorithms. It is not FIPS-validated and holds no
          certification, so it does not make any system compliant with any regime on its own — what
          it changes is the cryptography underneath.
        </p>
      </div>
    </section>
  );
}
