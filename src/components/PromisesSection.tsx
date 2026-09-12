import { CalendarClock, KeyRound, Layers } from 'lucide-react';

/*
 * Three promises, immediately under the hero, so a buyer knows what they are
 * buying before the page starts explaining lattices.
 *
 * Each one is deliberately an ENGINEERING outcome rather than a threat claim:
 * §5 of the guardrails forbids any framing that requires the buyer to accept a
 * prediction about quantum computers before they accept the offer. Nothing here
 * depends on when a cryptographically relevant quantum computer arrives.
 *
 * "Upgrade once" is a claim about shared envelope formats, which is true of the
 * design — envelope-registry is the canonical wire format for the stack. It is
 * NOT a claim that six packages are installable today; two are, and the
 * ecosystem section says exactly which.
 */
const promises = [
  {
    icon: CalendarClock,
    title: 'Move before the emergency',
    body: 'Start protecting long-lived data while it is a project you scope, rather than a deadline-driven infrastructure scramble someone else sets for you.',
  },
  {
    icon: KeyRound,
    title: 'Keep your keys',
    body: 'Omnituum runs inside your architecture. It does not require you to transfer custody of your server keys or your users’ keys to anyone, including us.',
  },
  {
    icon: Layers,
    title: 'Upgrade once',
    body: 'One cryptographic foundation and one envelope family across browser, server, storage, transport and devices — rather than a different answer in every product team.',
  },
];

export function PromisesSection() {
  return (
    <section id="promises" className="relative omni-seam omni-section-primary bg-omni-black">
      <div className="absolute top-0 left-0 right-0 omni-separator" />

      <div className="relative z-10 omni-container">
        <div className="omni-section-header">
          <span className="omni-eyebrow">What you get</span>
          <h2 className="omni-section-title">Three things this is for</h2>
          <p className="omni-section-subtitle">
            None of them require you to hold an opinion about when quantum computers arrive.
          </p>
        </div>

        <div className="omni-card-grid omni-card-grid-3">
          {promises.map((p) => (
            <div key={p.title} className="omni-card omni-card-interactive rounded-xl p-7 flex flex-col">
              <div className="omni-card-icon-block bg-omni-violet/10 border border-omni-violet/20">
                <p.icon className="w-5 h-5 text-omni-violet" />
              </div>
              <h3 className="omni-card-title mt-5">{p.title}</h3>
              <p className="omni-card-body flex-grow mt-3">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
