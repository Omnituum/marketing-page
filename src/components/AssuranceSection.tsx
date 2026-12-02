import { ArrowRight } from 'lucide-react';
import { NOT_FIPS, PRE_AUDIT } from '../content/site';

/* Home-page summary of assurance status; the full statement is /security/. */
const points = [
  { title: 'Not FIPS-validated', body: NOT_FIPS },
  { title: 'Pre-audit', body: PRE_AUDIT },
  { title: 'Public source', body: 'The core library is public and readable.' },
];

export function AssuranceSection() {
  return (
    <section id="assurance" className="relative omni-seam omni-section-primary bg-canvas">
      {/* Former section ids, kept so that existing links still land here. */}
      <span id="trust" aria-hidden="true" />
      <span id="substrate" aria-hidden="true" />
      <div className="relative z-10 omni-container">
        <div className="omni-section-header">
          <span className="omni-eyebrow">Security and assurance</span>
          <h2 className="omni-section-title">What has and has not been reviewed</h2>
        </div>

        <div className="omni-card-grid omni-card-grid-3">
          {points.map((p) => (
            <div key={p.title} className="omni-card rounded-xl p-6 flex flex-col">
              <h3 className="omni-card-title">{p.title}</h3>
              <p className="omni-card-body flex-grow">{p.body}</p>
            </div>
          ))}
        </div>

        <p className="text-center mt-10">
          <a
            href="security/"
            className="inline-flex items-center gap-1.5 text-link underline underline-offset-2 hover:text-accent-hover"
          >
            Read the security and assurance page
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}
