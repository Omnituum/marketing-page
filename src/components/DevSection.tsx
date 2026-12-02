/*
 * Integration resources. No code sample: an executable example is shown only
 * once it has been verified against the published package.
 */
export function DevSection() {
  return (
    <section id="developers" className="relative omni-seam omni-section-primary">
      <div className="relative z-10 omni-container omni-container-narrow">
        <div className="omni-section-header">
          <span className="omni-eyebrow">Integration</span>
          <h2 className="omni-section-title">Integration resources</h2>
          <p className="omni-section-subtitle">
            Documentation and source for the published package,{' '}
            <span className="omni-mono">@omnituum/pqc-shared</span>.
          </p>
        </div>

        <div className="omni-card rounded-xl p-6 md:p-7">
          <h3 className="omni-mono text-xs uppercase tracking-widest text-fg-secondary mb-5">
            Before you install
          </h3>
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-fg font-medium">Browsers need a secure context</dt>
              <dd className="text-fg-secondary mt-1 leading-relaxed">
                Browsers expose WebCrypto only in a secure context (
                <span className="omni-mono">https://</span> or{' '}
                <span className="omni-mono">localhost</span>).
              </dd>
            </div>
            <div>
              <dt className="text-fg font-medium">Pre-audit, not FIPS-validated</dt>
              <dd className="text-fg-secondary mt-1 leading-relaxed">
                Omnituum&apos;s libraries are pre-audit. No outside firm has reviewed them.
                Omnituum is not FIPS-validated: implementing a standardized algorithm confers no
                validation status.
              </dd>
            </div>
            <div>
              <dt className="text-fg font-medium">Tests</dt>
              <dd className="text-fg-secondary mt-1 leading-relaxed">
                <span className="omni-mono">pqc-shared</span> has an automated test suite and a
                continuous-integration workflow.
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="https://www.npmjs.com/package/@omnituum/pqc-shared"
            target="_blank"
            rel="noopener noreferrer"
            className="omni-btn omni-btn-secondary"
          >
            npm: @omnituum/pqc-shared
          </a>
          <a
            href="https://github.com/omnituum/pqc-shared"
            target="_blank"
            rel="noopener noreferrer"
            className="omni-btn omni-btn-secondary"
          >
            Source on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
