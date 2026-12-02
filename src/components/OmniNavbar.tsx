import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useRequestAccess } from '../context/RequestAccessContext';
import markUrl from '../brand/v1/logo/omnituum-mark-flat-dark.svg';

/*
 * Top bar per design-system/components/navigation.md: 56 px, bg.surface with a
 * border.decorative bottom edge, the flat mark at 32 px with the name as text
 * (a lockup is never shrunk below its 84 px minimum). The header is always
 * dark (data-theme="dark"), whatever theme the page below uses.
 */
export function OmniNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { handleRequestAccessClick } = useRequestAccess();

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'The problem', href: '#threats' },
    { label: 'Where it fits', href: '#use-cases' },
    { label: 'Architecture', href: '#technology' },
    { label: 'Ecosystem', href: '#ecosystem' },
    { label: 'In use', href: '#in-use' },
  ];

  return (
    <header data-theme="dark" className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-line-decorative">
      <a href="#main" className="omni-skip-link">Skip to main content</a>
      <nav aria-label="Primary" className="omni-container">
        <div className="flex items-center justify-between h-14">
          <a href="#hero" className="flex items-center gap-2 min-h-touch text-fg">
            <img src={markUrl} alt="" width={32} height={32} className="w-8 h-8" />
            <span className="font-sans font-semibold text-lg">Omnituum</span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="omni-label text-fg-secondary hover:text-fg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <button type="button" onClick={handleRequestAccessClick} className="omni-btn omni-btn-secondary">
              Contact
            </button>
          </div>

          <button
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
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center min-h-touch omni-label text-fg-secondary hover:text-fg"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={(e) => {
                setMobileMenuOpen(false);
                handleRequestAccessClick(e);
              }}
              className="omni-btn omni-btn-secondary w-full mt-4"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
