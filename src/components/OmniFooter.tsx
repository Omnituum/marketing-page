import { Mail, ExternalLink } from 'lucide-react';
import { useRequestAccess } from '../context/RequestAccessContext';
import lockupUrl from '../brand/v1/logo/omnituum-lockup-horizontal-dark.svg';
import markUrl from '../brand/v1/logo/omnituum-mark-flat-dark.svg';

export function OmniFooter() {
  const { handleRequestAccessClick } = useRequestAccess();

  return (
    // Always dark, whatever the page theme (dark home, light technical pages).
    <footer data-theme="dark" className="relative py-16 bg-canvas border-t border-line-decorative">
      <div className="omni-container">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            {/* Horizontal lockup at its 84 px minimum with 1x clear space
                (logo-usage.md). Where it cannot fit at that size, the mark
                alone with the name as text; a lockup is never shrunk. */}
            <div className="mb-4">
              <img
                src={lockupUrl}
                alt="Omnituum, Cryptographic Resilience Platform"
                width={387}
                height={84}
                className="hidden sm:block h-[84px] w-auto m-4 ml-0"
              />
              <div className="flex sm:hidden items-center gap-2">
                <img src={markUrl} alt="" width={32} height={32} className="w-8 h-8" />
                <span className="font-semibold text-lg text-fg">Omnituum</span>
              </div>
            </div>
            <p className="text-fg-secondary text-xs">
              Omnituum is the cryptographic security layer powering the{' '}
              <a
                href="https://loggielabs.com"
                className="text-link hover:text-accent-hover transition-colors"
              >
                Loggie platform
              </a>
              .
            </p>
          </div>

          {/* Partnership */}
          <div>
            <h4 className="text-fg font-semibold mb-4">Partnership</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#request-access"
                  onClick={handleRequestAccessClick}
                  className="text-fg-secondary hover:text-fg transition-colors text-sm flex items-center gap-1"
                >
                  Contact
                  <Mail className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href="#technology" className="text-fg-secondary hover:text-fg transition-colors text-sm">
                  Technology
                </a>
              </li>
            </ul>
          </div>

          {/* Technology / Standards */}
          <div>
            <h4 className="text-fg font-semibold mb-4">Technology</h4>
            <p className="text-fg-secondary text-xs mb-2">Standards</p>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://csrc.nist.gov/pubs/fips/203/final"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg-secondary hover:text-fg transition-colors text-sm flex items-center gap-1"
                >
                  NIST FIPS 203
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.rfc-editor.org/rfc/rfc7748"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg-secondary hover:text-fg transition-colors text-sm flex items-center gap-1"
                >
                  RFC 7748 (X25519)
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://csrc.nist.gov/pubs/fips/204/final"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg-secondary hover:text-fg transition-colors text-sm flex items-center gap-1"
                >
                  NIST FIPS 204
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <span className="text-fg-secondary text-sm">ML-KEM-1024 · ML-DSA-65</span>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-fg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://github.com/omnituum/pqc-shared"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg-secondary hover:text-fg transition-colors text-sm flex items-center gap-1"
                >
                  GitHub
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.npmjs.com/package/@omnituum/pqc-shared"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg-secondary hover:text-fg transition-colors text-sm flex items-center gap-1"
                >
                  npm
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/omnituum/pqc-shared/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg-secondary hover:text-fg transition-colors text-sm flex items-center gap-1"
                >
                  Releases
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal clarity */}
        <div className="mb-8 text-center space-y-2">
          <p className="text-fg-secondary text-xs max-w-2xl mx-auto">
            Omnituum provides cryptographic software components implementing NIST-standardized algorithms.
            It is not itself FIPS-validated, and the library is pre-audit.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-line-decorative">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-fg-secondary text-sm">
              &copy; {new Date().getFullYear()} Omnituum. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://loggielabs.com"
                className="text-fg-secondary hover:text-fg transition-colors text-sm"
              >
                Loggie
              </a>
              <a
                href="#request-access"
                onClick={handleRequestAccessClick}
                aria-label="Contact"
                className="flex items-center justify-center min-w-target min-h-target text-fg-secondary hover:text-fg transition-colors"
              >
                <Mail className="w-5 h-5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
