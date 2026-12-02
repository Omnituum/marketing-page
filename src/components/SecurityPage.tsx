import type { ReactNode } from 'react';
import { OmniNavbar } from './OmniNavbar';
import { OmniFooter } from './OmniFooter';
import { ContactSection } from './ContactSection';
import {
  CONTACT_EMAIL,
  IN_DEVELOPMENT,
  NOT_FIPS,
  PACKAGES,
  PRE_AUDIT,
  VERSIONS_READ,
} from '../content/site';

/*
 * Security and assurance. The page body is the static light theme
 * (<html data-theme="light"> in security/index.html); the header and footer
 * stay dark. Every substantive sentence is reviewed claim wording. The page
 * describes implemented standards, status and scoped properties with their
 * limits; it carries no description of open findings.
 */

const layers = [
  {
    title: 'Algorithm specification',
    body: [
      'ML-KEM is the key-encapsulation scheme standardized in FIPS 203, and ML-DSA the signature scheme standardized in FIPS 204. X25519 is specified in RFC 7748.',
      'An algorithm standard defines the algorithm and its requirements. Implementing a standardized algorithm does not, by itself, establish that a particular implementation has been independently validated.',
    ],
  },
  {
    title: 'Library implementation',
    body: [
      'pqc-shared implements the ML-KEM scheme standardized in FIPS 203 (ML-KEM-1024) and the ML-DSA scheme standardized in FIPS 204 (ML-DSA-65), using pinned third-party implementations of the primitives. It contains no proprietary primitive.',
      'pqc-shared has an automated test suite and a continuous-integration workflow.',
    ],
  },
  {
    title: 'Application integration',
    body: [
      'Properties of a library do not carry over automatically to an application that uses it. How keys are stored, which formats are written and what the surrounding system trusts are decided in each integration.',
    ],
  },
  {
    title: 'Independent assurance',
    body: [NOT_FIPS, PRE_AUDIT],
  },
];

const algorithms = [
  { name: 'ML-KEM-1024', role: 'Key encapsulation', basis: 'FIPS 203', kind: 'Post-quantum' },
  { name: 'ML-DSA-65', role: 'Digital signatures', basis: 'FIPS 204', kind: 'Post-quantum' },
  { name: 'X25519', role: 'Key agreement', basis: 'RFC 7748', kind: 'Classical' },
];

const formats = [
  <>
    the hybrid envelope (<code className="omni-mono">omnituum.hybrid.v1</code> and{' '}
    <code className="omni-mono">v2</code>)
  </>,
  <>
    the vault format (<code className="omni-mono">enc.v1</code> and <code className="omni-mono">v2</code>)
  </>,
  <>the file format&apos;s version and suite bytes</>,
];

const isNot = [
  'Not a FIPS-validated module.',
  'Not an auditor or a certification body.',
  'Not a scanning product.',
  'Not a key-custody service.',
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-12 md:py-14 border-t border-line-decorative">
      <h2 id={`${id}-title`} className="omni-heading-3 text-fg mb-6">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-canvas text-fg overflow-x-hidden">
      <OmniNavbar page="security" />
      <main id="main" tabIndex={-1}>
        <div className="omni-container omni-container-narrow pt-28 md:pt-32 pb-8">
          <p className="omni-eyebrow">Security</p>
          <h1 className="omni-heading-1 text-fg mb-6">Security and assurance</h1>
          <p className="omni-body-l text-fg-secondary max-w-2xl">
            What Omnituum&apos;s libraries implement, what is published, what has and has not been
            reviewed, and the limits of each statement on this page.
          </p>
          <ul className="flex flex-wrap gap-2.5 mt-8" aria-label="Status summary">
            {['Not FIPS-validated', 'Pre-audit', 'Two packages on npm'].map((s) => (
              <li key={s} className="omni-mono text-xs text-fg px-3 py-2 rounded-lg bg-surface border border-line-decorative">
                {s}
              </li>
            ))}
          </ul>

          <Section id="layers" title="Four layers, four different questions">
            <div className="grid gap-4 md:grid-cols-2">
              {layers.map((l) => (
                <div key={l.title} className="omni-card rounded-xl p-6">
                  <h3 className="omni-card-title">{l.title}</h3>
                  {l.body.map((p) => (
                    <p key={p} className="omni-card-body mt-3">
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </Section>

          <Section id="algorithms" title="Algorithms and parameter sets">
            <p className="text-fg-secondary leading-relaxed mb-4">
              Public-key algorithms implemented in <span className="omni-mono">pqc-shared</span> 0.7.1,
              the version published on npm:
            </p>
            {/* Scrolls sideways on narrow screens; focusable so the keyboard can scroll it. */}
            <div className="omni-code-scroll" role="region" aria-label="Algorithms table" tabIndex={0}>
              <table className="w-full text-sm text-left">
                <caption className="sr-only">Public-key algorithms implemented in pqc-shared 0.7.1</caption>
                <thead>
                  <tr className="border-b border-line-decorative text-fg">
                    <th scope="col" className="py-3 pr-4 font-semibold">Algorithm</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">Use</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">Specification</th>
                    <th scope="col" className="py-3 font-semibold">Kind</th>
                  </tr>
                </thead>
                <tbody>
                  {algorithms.map((a) => (
                    <tr key={a.name} className="border-b border-line-decorative text-fg-secondary">
                      <th scope="row" className="py-3 pr-4 omni-mono text-fg font-medium">{a.name}</th>
                      <td className="py-3 pr-4">{a.role}</td>
                      <td className="py-3 pr-4">{a.basis}</td>
                      <td className="py-3">{a.kind}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </Section>

          <Section id="hybrid" title="The hybrid key-wrap">
            <p className="text-fg leading-relaxed">
              In <span className="omni-mono">pqc-shared</span> 0.7.1, the version published on npm,
              new hybrid envelopes use the format{' '}
              <code className="omni-mono">omnituum.hybrid.v2</code>. Its key-wrap requires both the
              X25519 secret and the ML-KEM secret to recover a key.
            </p>
            <p className="text-fg-secondary leading-relaxed mt-4">
              This does not apply to data in the earlier{' '}
              <code className="omni-mono">omnituum.hybrid.v1</code> format, which 0.7.1 can still read.
            </p>
          </Section>

          <Section id="formats" title="Format versions">
            <p className="text-fg leading-relaxed">
              In <span className="omni-mono">pqc-shared</span> 0.7.1, these formats carry a version
              identifier, and their readers reject versions not on an allow-list:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-fg-secondary">
              {formats.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
            <p className="text-fg-secondary text-sm mt-4">
              The statement covers the formats named here and no others.
            </p>
          </Section>

          <Section id="libraries" title="Libraries and their status">
            <ul className="space-y-4">
              {PACKAGES.map((pkg) => (
                <li key={pkg.name} className="omni-card rounded-xl p-5">
                  <p className="text-xs font-medium text-fg-secondary">
                    {pkg.label}
                    {pkg.version ? ` · version ${pkg.version}` : ''}
                    {pkg.status === 'published' ? ' · pre-audit' : ''}
                  </p>
                  <p className="mt-2 omni-mono text-sm font-semibold">
                    {pkg.href ? (
                      <a href={pkg.href} target="_blank" rel="noopener noreferrer" className="text-link underline underline-offset-2 hover:text-accent-hover">
                        {pkg.name}
                      </a>
                    ) : (
                      pkg.name
                    )}
                  </p>
                  <p className="omni-card-body mt-2">{pkg.description}</p>
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-3 text-fg-secondary leading-relaxed">
              <p>In development · not published: {IN_DEVELOPMENT.join(', ')}.</p>
              <p>
                Two Omnituum packages are on npm: <span className="omni-mono">pqc-shared</span> and{' '}
                <span className="omni-mono">noise-kyber</span>. The other packages are not published.
              </p>
              <p>
                Two Omnituum repositories have a continuous-integration workflow:{' '}
                <span className="omni-mono">pqc-shared</span> and{' '}
                <span className="omni-mono">pqc-embedded</span>. The other packages have none.
              </p>
              <p>The core library is public and readable.</p>
              <p className="text-sm">
                Versions read from npm on {VERSIONS_READ}. Publication on npm is not a statement of
                security review, production readiness or support.
              </p>
            </div>
          </Section>

          <Section id="scope" title="What Omnituum is not">
            <ul className="list-disc pl-6 space-y-2 text-fg-secondary">
              {isNot.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Section>

          <Section id="reporting" title="Security reporting">
            <div className="space-y-4 leading-relaxed">
              <p className="text-fg">
                To request a channel for reporting a suspected security issue involving
                Omnituum&apos;s libraries, contact{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="omni-mono text-link underline underline-offset-2 hover:text-accent-hover">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
              <p className="text-fg">
                This address is an ordinary email inbox. Do not include vulnerability details,
                proof-of-concept code, credentials, cryptographic keys or other sensitive technical
                information in your initial message.
              </p>
              <p className="text-fg">
                Request an appropriate reporting channel before transmitting sensitive technical
                information.
              </p>
              <p className="text-fg-secondary text-sm">
                This is an interim contact procedure, not a complete vulnerability disclosure policy.
              </p>
            </div>
          </Section>
        </div>

        <ContactSection />
      </main>
      <OmniFooter page="security" />
    </div>
  );
}
