import { OmniNavbar } from './OmniNavbar';
import { OmniHero } from './OmniHero';
import { ThreatSection } from './ThreatSection';
import { WhySection } from './WhySection';
import { TechSection } from './TechSection';
import { DevSection } from './DevSection';
import { AssuranceSection } from './AssuranceSection';
import { ContactSection } from './ContactSection';
import { OmniFooter } from './OmniFooter';

// The theme is static: <html data-theme="dark"> in index.html. Nothing toggles
// it at runtime and there is no theme switcher.
export default function OmniPage() {
  return (
    <div className="min-h-screen bg-canvas text-fg overflow-x-hidden">
      <OmniNavbar page="home" />
      <main id="main" tabIndex={-1}>
        <OmniHero />
        <ThreatSection />
        <WhySection />
        <TechSection />
        <DevSection />
        <AssuranceSection />
        <ContactSection legacyAnchors />
      </main>
      <OmniFooter page="home" />
    </div>
  );
}
