import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import markUrl from '../brand/v1/logo/omnituum-mark-flat-dark.svg';

export type SitePage = 'home' | 'security';

/** Cross-page links are relative to the page. Verified for root hosting only; other hosting is checked at release. */
export function homeHref(page: SitePage, anchor: string) {
  return page === 'home' ? anchor : `../${anchor}`;
}

/*
 * Top bar per design-system/components/navigation.md: 56 px, bg.surface with a
 * border.decorative bottom edge, the flat mark at 32 px with the name as text
 * (a lockup is never shrunk below its 84 px minimum). The header is always
 * dark (data-theme="dark"), whatever theme the page below uses.
 */
export function OmniNavbar({ page }: { page: SitePage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Escape closes the open menu and returns focus to the button that opened it.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMobileMenuOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'The problem', href: homeHref(page, '#threats') },
    { label: 'Approach', href: homeHref(page, '#why') },
    { label: 'Technology', href: homeHref(page, '#technology') },
    { label: 'Security', href: page === 'home' ? 'security/' : './', current: page === 'security' },
  ];
  const contactHref = '#contact';

  return (
    <header data-theme="dark" className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-line-decorative">
      <a href="#main" className="omni-skip-link">Skip to main content</a>
      <nav aria-label="Primary" className="omni-container">
        <div className="flex items-center justify-between h-14">
          <a href={page === 'home' ? '#hero' : '../'} className="flex items-center gap-2 min-h-touch text-fg">
            <img src={markUrl} alt="" width={32} height={32} className="w-8 h-8" />
            <span className="font-sans font-semibold text-lg">Omnituum</span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={link.current ? 'page' : undefined}
                className={`omni-label transition-colors ${link.current ? 'text-fg underline underline-offset-4' : 'text-fg-secondary hover:text-fg'}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <a href={contactHref} className="omni-btn omni-btn-secondary">
              Contact
            </a>
          </div>

          <button
            ref={menuButton}
            type="button"
            className="md:hidden flex items-center justify-center min-w-touch min-h-touch text-fg"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-surface border-t border-line-decorative">
          <div className="omni-container py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={link.current ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center min-h-touch omni-label ${link.current ? 'text-fg' : 'text-fg-secondary hover:text-fg'}`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={contactHref}
              onClick={() => setMobileMenuOpen(false)}
              className="omni-btn omni-btn-secondary w-full mt-4"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
