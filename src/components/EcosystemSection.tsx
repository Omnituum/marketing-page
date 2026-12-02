import { Box, Bluetooth, Database, FileJson, Globe, KeyRound, QrCode } from 'lucide-react';

type PackageStatus = 'npm' | 'Source' | 'In development' | 'Experimental';

// Package state is carried by the word, never by colour (components/README.md
// rule 6): every label uses the same neutral treatment.
const statusStyles: Record<PackageStatus, string> = {
  npm: 'bg-surface text-fg-secondary border-line-decorative',
  Source: 'bg-surface text-fg-secondary border-line-decorative',
  'In development': 'bg-surface text-fg-secondary border-line-decorative',
  Experimental: 'bg-surface text-fg-secondary border-line-decorative',
};

const packages: Array<{
  icon: typeof Box;
  name: string;
  status: PackageStatus;
  description: string;
  /** npm page, or the public repository. Omitted when there is nothing to link. */
  href?: string;
}> = [
  {
    icon: KeyRound,
    name: '@omnituum/pqc-shared',
    status: 'npm',
    description:
      'The core substrate: hybrid X25519 + ML-KEM-1024 encryption, ML-DSA-65 signatures, identity vault, and encrypted file format.',
    href: 'https://www.npmjs.com/package/@omnituum/pqc-shared',
  },
  {
    icon: QrCode,
    name: '@omnituum/noise-kyber',
    status: 'npm',
    description:
      'Device pairing.',
    href: 'https://www.npmjs.com/package/@omnituum/noise-kyber',
  },
  {
    icon: Globe,
    name: '@omnituum/pqc-web',
    status: 'In development',
    description:
      'Encrypted HTTP transport: one hybrid KEM handshake per session, then every response sealed with XChaCha20-Poly1305.',
  },
  {
    icon: FileJson,
    name: '@omnituum/envelope-registry',
    status: 'Source',
    description:
      'Canonical wire formats for the whole stack — envelope schemas, validation, type detection, and migration paths.',
    href: 'https://github.com/Omnituum/envelope-registry',
  },
  {
    icon: Database,
    name: '@omnituum/pqc-db',
    status: 'In development',
    description:
      'Server-side field encryption with hybrid-wrapped keys, plus ML-DSA-signed attestations of encryption posture.',
  },
  {
    icon: Box,
    name: 'omnituum-pqc (Python)',
    status: 'In development',
    description:
      'Server-side ML-DSA-65 signing, verification, and BLAKE3 Merkle proofs for Python backends.',
  },
  {
    icon: Bluetooth,
    name: '@omnituum/pqc-ble',
    status: 'Experimental',
    description:
      'BLE mesh envelope toolkit — chunked, padded post-quantum encrypted messaging between devices.',
  },
];

export function EcosystemSection() {
  return (
    <section id="ecosystem" className="relative omni-seam omni-section-primary bg-canvas">
      <div className="relative z-10 omni-container">
        {/* Section header with eyebrow */}
        <div className="omni-section-header">
          <span className="omni-eyebrow">Ecosystem</span>
          <h2 className="omni-section-title">
            One shared layer, not six in-house versions
          </h2>
          <p className="omni-section-subtitle">
            A family of packages built on the same hybrid core and the same envelope formats — from
            browser identities to server-side transport, storage and attestation. The point is that
            your teams should not each be inventing an incompatible answer to the same problem.
          </p>
        </div>

        {/* Package cards */}
        <div className="omni-card-grid omni-card-grid-3">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="omni-card omni-card-interactive rounded-xl p-6 flex flex-col"
            >
              <div className="flex justify-between mb-5">
                <div className="omni-card-icon-block bg-subtle border border-line-decorative mb-0">
                  <pkg.icon className="w-5 h-5 text-accent-icon" />
                </div>
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-full border h-fit ${statusStyles[pkg.status]}`}
                >
                  {pkg.status === 'npm' ? 'On npm' : pkg.status}
                </span>
              </div>
              <h3 className="text-fg font-mono text-sm font-semibold mb-3 break-words">
                {pkg.href ? (
                  <a
                    href={pkg.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-fg transition-colors"
                  >
                    {pkg.name}
                  </a>
                ) : (
                  pkg.name
                )}
              </h3>
              <p className="omni-card-body flex-grow">{pkg.description}</p>
            </div>
          ))}
        </div>

        <p className="text-fg-secondary text-sm text-center mt-10 max-w-2xl mx-auto">
          All packages share the same NIST-standardized primitives and envelope formats.
          Two are installable today: <span className="omni-mono">@omnituum/pqc-shared</span> and{' '}
          <span className="omni-mono">@omnituum/noise-kyber</span>. Packages marked
          &ldquo;Source&rdquo; have public repositories; those marked &ldquo;In development&rdquo;
          are neither published nor public yet. Omnituum is pre-audit — no outside firm has
          reviewed this code.
        </p>
      </div>
    </section>
  );
}
