import { ExternalLink } from 'lucide-react';
import lockupUrl from '../brand/v1/logo/omnituum-lockup-horizontal-dark.svg';
import markUrl from '../brand/v1/logo/omnituum-mark-flat-dark.svg';
import { NOT_FIPS, PRE_AUDIT } from '../content/site';
import { homeHref, type SitePage } from './OmniNavbar';

const external = (label: string, href: string) => ({ label, href, external: true });

export function OmniFooter({ page }: { page: SitePage }) {
  const columns = [
    {
      title: 'Site',
      links: [
        { label: 'The problem', href: homeHref(page, '#threats') },
        { label: 'Approach', href: homeHref(page, '#why') },
        { label: 'Technology', href: homeHref(page, '#technology') },
        { label: 'Security and assurance', href: page === 'home' ? 'security/' : './' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    {
      title: 'Specifications',
      links: [
        external('FIPS 203 (ML-KEM)', 'https://csrc.nist.gov/pubs/fips/203/final'),
        external('FIPS 204 (ML-DSA)', 'https://csrc.nist.gov/pubs/fips/204/final'),
        external('RFC 7748 (X25519)', 'https://www.rfc-editor.org/rfc/rfc7748'),
      ],
    },
    {
      title: 'Source',
      links: [
        external('pqc-shared on GitHub', 'https://github.com/omnituum/pqc-shared'),
        external('pqc-shared on npm', 'https://www.npmjs.com/package/@omnituum/pqc-shared'),
        external('pqc-shared releases', 'https://github.com/omnituum/pqc-shared/releases'),
      ],
    },
  ];

  return (
    // Always dark, whatever the page theme (dark home, light /security/).
    <footer data-theme="dark" className="relative py-16 bg-canvas border-t border-line-decorative">
      <div className="omni-container">
        <div className="grid gap-8 mb-12 sm:grid-cols-3 xl:grid-cols-5">
          <div className="sm:col-span-3 xl:col-span-2">
            {/* Horizontal lockup at its 84 px minimum with 1x clear space
                (logo-usage.md). Where it cannot fit at that size, the mark
                alone with the name as text; a lockup is never shrunk. */}
            <div className="mb-4">
              <img
                src={lockupUrl}
                alt="Omnituum, Cryptographic Resilience Platform"
                width={387}
                height={84}
                className="hidden sm:block h-[84px] w-auto max-w-none m-4 ml-0"
              />
              <div className="flex sm:hidden items-center gap-2">
                <img src={markUrl} alt="" width={32} height={32} className="w-8 h-8" />
                <span className="font-semibold text-lg text-fg">Omnituum</span>
              </div>
            </div>
            <p className="text-fg-secondary text-sm">Omnituum develops cryptographic libraries.</p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-fg font-semibold text-base mb-4">{col.title}</h2>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...('external' in link ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-fg-secondary hover:text-fg transition-colors text-sm inline-flex items-center gap-1"
                    >
                      {link.label}
                      {'external' in link && <ExternalLink className="w-3 h-3" aria-hidden="true" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mb-8 text-center">
          <p className="text-fg-secondary text-xs max-w-2xl mx-auto">
            {NOT_FIPS} {PRE_AUDIT}
          </p>
        </div>

        <div className="pt-8 border-t border-line-decorative">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <p className="text-fg-secondary text-sm">
              &copy; {new Date().getFullYear()} Omnituum. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
