import { ArrowRight } from 'lucide-react';
import { useRequestAccess } from '../context/RequestAccessContext';

export function CTASection() {
  const { handleRequestAccessClick } = useRequestAccess();

  // V1 brand: a plain section on the canvas; no glow, grid or atmospheric layer.
  return (
    <section className="relative omni-seam omni-section-chapter">
      <div className="omni-container omni-container-narrow text-center">
        <h2 className="omni-heading-1 text-fg mb-8">
          Questions about post-quantum migration?
        </h2>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button type="button" onClick={handleRequestAccessClick} className="omni-btn omni-btn-lg omni-btn-primary">
            Contact
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
          <a href="https://loggielabs.com" className="omni-btn omni-btn-lg omni-btn-secondary">
            See it in Action
            <span className="text-link">→ Loggie</span>
          </a>
        </div>

        <p className="text-fg-secondary mt-10">
          Already integrated in the Loggie platform.
        </p>
      </div>
    </section>
  );
}
