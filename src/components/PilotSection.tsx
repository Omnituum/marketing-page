import { RequestPilotAccessForm } from './RequestPilotAccessForm';

export function PilotSection() {
  return (
    <section id="pilot" className="relative omni-seam omni-section-primary bg-omni-black">
      {/* Destination section - increased padding */}
      <div className="relative z-10 omni-container">
        {/* Section header with eyebrow */}
        <div className="omni-section-header">
          <h2 className="omni-section-title">
            Contact
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Form - centered container */}
          <div className="omni-card rounded-xl p-7 md:p-10">
            <RequestPilotAccessForm />
          </div>
        </div>
      </div>
    </section>
  );
}
