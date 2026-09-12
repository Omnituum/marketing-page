import { ArrowRight, ChevronDown } from 'lucide-react';
import { OmniBackground } from './shared/OmniBackground';
import { DecodeText } from './shared/DecodeText';
import { useRequestAccess } from '../context/RequestAccessContext';

/*
 * The hero leads with the migration problem, not the cryptography.
 *
 * This is not a style preference — it is what CLAIM_GUARDRAILS.md §5 already
 * requires: "Lead with migration work, not quantum-computer predictions. The
 * buyer is answering an audit question, a payer questionnaire, a cyber-insurance
 * renewal, or a board risk question — not making a bet about when a
 * cryptographically relevant quantum computer arrives."
 *
 * The previous hero opened on "Post-Quantum Security, Built for the Web", which
 * describes the implementation and leaves a security architect to work out for
 * themselves which budget line it comes out of. ML-KEM-1024 and ML-DSA-65 are
 * still here — as the proof strip underneath, which is what they are.
 *
 * No quantum timeline, no "Q-Day", no threat inflation and no regulatory date:
 * every date in the workspace is unverified against a primary source (GTM-08).
 */
export function OmniHero() {
  const { handleRequestAccessClick } = useRequestAccess();

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <OmniBackground />

      <div className="relative z-10 w-full omni-container py-24 md:py-32">
        <div className="max-w-4xl">
          <p className="omni-mono text-xs uppercase tracking-widest text-omni-teal mb-7">
            A migration layer, not another security vendor
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-bold mb-8 leading-[1.06] tracking-[-0.03em]">
            <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              Add post-quantum protection
            </span>
            <br />
            <span className="bg-gradient-to-r from-omni-violet via-omni-indigo to-omni-teal bg-clip-text text-transparent">
              <DecodeText text="without rebuilding your app" />
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-300/90 max-w-2xl mb-5 leading-relaxed">
            Omnituum gives engineering teams a hybrid cryptographic layer for protecting sensitive
            data, browser identities and system-to-system communication with both classical and
            post-quantum cryptography.
          </p>

          <p className="text-base text-gray-400 max-w-2xl mb-5 leading-relaxed">
            Your server keys stay in your infrastructure or KMS. Your users' private keys stay on
            their devices. Omnituum does not become another custodian you have to trust.
          </p>

          <p className="text-base text-gray-400 max-w-2xl mb-10 leading-relaxed">
            Begin the transition on the systems that need it now, without waiting for the rest of
            your stack to be rewritten.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5 mb-10">
            <button
              onClick={handleRequestAccessClick}
              className="omni-btn omni-btn-lg bg-omni-violet/90 hover:bg-omni-violet
                         text-white font-medium justify-center"
            >
              Plan a post-quantum pilot
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#technology"
              className="omni-btn omni-btn-lg bg-transparent hover:bg-white/[0.04]
                         text-gray-300 hover:text-white border border-gray-700
                         hover:border-gray-600 font-medium justify-center"
            >
              See the architecture
            </a>
          </div>

          {/* The algorithms, demoted to what they actually are: proof that the
              claim above rests on standardized primitives. */}
          <div className="omni-chip inline-flex flex-wrap gap-x-2 gap-y-1">
            <span className="omni-mono text-xs text-gray-300 tracking-tight">
              X25519 + ML-KEM-1024 · ML-DSA-65 · browser and server · zero custody
            </span>
          </div>
          <p className="omni-mono text-[0.6875rem] uppercase tracking-widest text-gray-400 mt-3">
            Standardized in FIPS 203/204 — not FIPS-validated · pre-audit
          </p>

          <div className="flex flex-wrap items-center gap-6 text-sm mt-8">
            <a href="https://studio.omnituum.com" className="text-gray-400 hover:text-white transition-colors">
              PQC Studio
            </a>
            <a
              href="https://github.com/omnituum/pqc-shared"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.npmjs.com/package/@omnituum/pqc-shared"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              npm
            </a>
            <span className="omni-mono text-xs text-gray-400 px-3 py-1.5 rounded-lg bg-omni-dark/50 border border-omni-indigo/15">
              v0.7.1
            </span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <a href="#promises" className="flex flex-col items-center gap-2 text-gray-500/60 hover:text-gray-400 transition-colors">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
