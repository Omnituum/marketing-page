import { OmniNavbar } from './OmniNavbar';
import { OmniHero } from './OmniHero';
import { PromisesSection } from './PromisesSection';
import { ThreatSection } from './ThreatSection';
import { UseCasesSection } from './UseCasesSection';
import { ProofInProductionSection } from './ProofInProductionSection';
import { SolutionSection } from './SolutionSection';
import { SubstrateSection } from './SubstrateSection';
import { WhySection } from './WhySection';
import { TechSection } from './TechSection';
import { FeaturesSection } from './FeaturesSection';
import { EcosystemSection } from './EcosystemSection';
import { TrustSection } from './TrustSection';
import { DevSection } from './DevSection';
import { PilotSection } from './PilotSection';
import { CTASection } from './CTASection';
import { OmniFooter } from './OmniFooter';
import { RequestAccessProvider } from '../context/RequestAccessContext';

// The theme is static: <html data-theme="dark"> in index.html. Nothing toggles
// it at runtime and there is no theme switcher.
export default function OmniPage() {
  return (
    <RequestAccessProvider>
      <div className="min-h-screen bg-canvas text-fg overflow-x-hidden">
        <OmniNavbar />
        <main id="main" tabIndex={-1}>
          {/* Problem and benefit first. A security architect needs to know
              which budget line this comes out of before any lattice appears. */}
          <OmniHero />
          <PromisesSection />
          <ThreatSection />
          <UseCasesSection />
          <WhySection />

          {/* Then how it works. */}
          <SolutionSection />
          <TechSection />
          <FeaturesSection />
          <EcosystemSection />
          <ProofInProductionSection />

          {/* Then the boundaries. "What Omnituum is and isn't" is excellent
              expectation-setting and poor acquisition — it used to run fourth,
              telling a prospect six things we are not before they knew why they
              needed us. It belongs with the trust material. */}
          <SubstrateSection />
          <TrustSection />
          <DevSection />
          <PilotSection />
          <CTASection />
        </main>
        <OmniFooter />
      </div>
    </RequestAccessProvider>
  );
}
