/*
 * Shared wording for the home page and /security/. Every substantive sentence
 * here is reviewed claim wording; change it only through claims review.
 */

/** The general-inquiry address approved by the operator. */
export const CONTACT_EMAIL = 'contact@omnituum.com';

/** Shown beside the address wherever it appears. */
export const EMAIL_NOTICE =
  'For general business inquiries only. Do not send confidential records, credentials, cryptographic keys, system configurations or sensitive technical inventories by email.';

/** Date on which the npm versions below were read from the registry. */
export const VERSIONS_READ = '2 December 2026';

export const NOT_FIPS = 'Omnituum is not FIPS-validated.';
export const PRE_AUDIT = "Omnituum's libraries are pre-audit. No outside firm has reviewed them.";

export type PackageStatus = 'published' | 'source' | 'development';

export interface PackageEntry {
  name: string;
  status: PackageStatus;
  /** Status label, stated as fact: publication is not an assurance statement. */
  label: string;
  version?: string;
  description: string;
  href?: string;
}

/** Package status labels, one per publication state. */
export const PACKAGES: PackageEntry[] = [
  {
    name: '@omnituum/pqc-shared',
    status: 'published',
    label: 'Published on npm',
    version: '0.7.1',
    description:
      'Hybrid X25519 + ML-KEM-1024 encryption, ML-DSA-65 signatures, an identity vault and an encrypted file format. Its source repository is public.',
    href: 'https://www.npmjs.com/package/@omnituum/pqc-shared',
  },
  {
    name: '@omnituum/noise-kyber',
    status: 'published',
    label: 'Published on npm',
    version: '0.2.1',
    description: 'Device pairing.',
    href: 'https://www.npmjs.com/package/@omnituum/noise-kyber',
  },
  {
    name: '@omnituum/envelope-registry',
    status: 'source',
    label: 'Public source · not on npm',
    description: 'Envelope schemas, validation and type detection.',
    href: 'https://github.com/Omnituum/envelope-registry',
  },
];

/** Unpublished packages: named, with no capability described. */
export const IN_DEVELOPMENT = ['pqc-web', 'pqc-db', 'pqc-ble', 'pqc-vault', 'a Python package'];
