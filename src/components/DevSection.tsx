import { Terminal, Copy, Check } from 'lucide-react';
import { useState, type ReactNode } from 'react';

const codeExample = `import {
  generateHybridIdentity,
  hybridEncrypt,
  hybridDecryptToString,
  getPublicKeys
} from '@omnituum/pqc-shared';

const bob = await generateHybridIdentity('Bob');
if (!bob) throw new Error('identity generation failed');

const envelope = await hybridEncrypt(
  'Hello',
  getPublicKeys(bob)
);

const plaintext = await hybridDecryptToString(envelope, bob);`;

/** Keywords, string literals and call sites, coloured by pattern. */
const TOKEN = /(\b(?:import|from|const|await|throw|new|if)\b)|('[^']*')|([A-Za-z_$][\w$]*)(?=\()/g;

function highlight(source: string) {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of source.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(source.slice(last, at));
    const cls = m[1] ? 'text-omni-indigo' : m[2] ? 'text-green-400' : 'text-yellow-400';
    out.push(
      <span key={key++} className={cls}>
        {m[0]}
      </span>,
    );
    last = at + m[0].length;
  }
  out.push(source.slice(last));
  return out;
}

export function DevSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeExample);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="developers" className="relative omni-seam omni-section-primary omni-substrate material-noise">

      <div className="relative z-10 omni-container omni-container-narrow">
        {/* Section header with eyebrow */}
        <div className="omni-section-header">
          <span className="omni-eyebrow">Integration</span>
          <h2 className="omni-section-title">
            Developer-friendly API
          </h2>
          <p className="omni-section-subtitle">
            Integrate post-quantum encryption into your application with a simple, intuitive API.
          </p>
        </div>

        {/* Code block - clearly separated with overflow handling */}
        <div className="omni-card rounded-xl overflow-hidden shadow-lg shadow-black/20">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-omni-indigo/10">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-omni-indigo" />
              <span className="text-sm text-gray-400">@omnituum/pqc-shared</span>
            </div>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-gray-400
                         hover:text-white transition-colors rounded bg-omni-dark/50 hover:bg-omni-dark"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  Copy
                </>
              )}
            </button>
          </div>

          {/* Code — rendered from `codeExample`, the single source of truth.
              It used to be hand-written JSX duplicating that string, which meant
              the Copy button could hand a developer different code from the one
              on screen. Highlighting is applied by pattern, not by hand. */}
          <pre className="p-4 omni-code-scroll text-sm">
            <code className="text-gray-300">{highlight(codeExample)}</code>
          </pre>
        </div>

        {/* Requirements a consumer hits on their first install. All three are
            documented in pqc-shared's own README and none of them were on this
            page: the secure-context rule is a hard requirement rather than a
            degradation, Node 18's WebCrypto polyfill was removed when it went
            end-of-life, and the library has never been externally reviewed. */}
        <div className="mt-8 omni-card rounded-xl p-6 md:p-7">
          <h3 className="omni-mono text-xs uppercase tracking-widest text-omni-teal mb-5">
            Before you install
          </h3>
          <dl className="space-y-4 text-sm">
            <div>
              <dt className="text-white font-medium">Browsers need a secure context</dt>
              <dd className="text-gray-400 mt-1 leading-relaxed">
                The vault and <span className="omni-mono">.oqe</span> file APIs call WebCrypto,
                which browsers expose only over <span className="omni-mono">https://</span> or{' '}
                <span className="omni-mono">localhost</span>. Elsewhere they throw{' '}
                <span className="omni-mono">SecureContextRequiredError</span>. This is a hard
                requirement, not a degradation.
              </dd>
            </div>
            <div>
              <dt className="text-white font-medium">Node 20 or newer</dt>
              <dd className="text-gray-400 mt-1 leading-relaxed">
                Node 18 reached end-of-life and its WebCrypto polyfill has been removed. Deno, Bun
                and Cloudflare Workers expose <span className="omni-mono">globalThis.crypto</span>{' '}
                natively.
              </dd>
            </div>
            <div>
              <dt className="text-white font-medium">Pre-audit</dt>
              <dd className="text-gray-400 mt-1 leading-relaxed">
                No outside firm has reviewed this code. It ships golden test vectors for regression
                detection, and it is not FIPS-validated — implementing a standardized algorithm
                confers no validation status.
              </dd>
            </div>
          </dl>
        </div>

        {/* Open Source & Pilots - separated from code block */}
        <div className="mt-16 omni-card rounded-xl p-8 md:p-10">
          <h3 className="text-lg font-semibold text-white mb-8 text-center">Open Source &amp; Pilots</h3>
          <div className="omni-card-grid omni-card-grid-3 mb-8">
            <div className="text-center p-5 rounded-xl bg-green-500/10 border border-green-500/20">
              <span className="text-green-400 font-medium">Open source</span>
              <p className="text-gray-400 text-sm mt-2">Core cryptographic primitives (Omnituum substrate)</p>
            </div>
            <div className="text-center p-5 rounded-xl bg-omni-violet/10 border border-omni-violet/20">
              <span className="text-omni-violet font-medium">Pilot access</span>
              <p className="text-gray-400 text-sm mt-2">Deployment guidance, audits, integration support</p>
            </div>
            <div className="text-center p-5 rounded-xl bg-gray-500/10 border border-gray-500/20">
              <span className="text-gray-400 font-medium">Closed</span>
              <p className="text-gray-500 text-sm mt-2">Product semantics, workflows, governance, operational systems</p>
            </div>
          </div>
          <p className="text-gray-400 text-center mb-8">
            Open source enables review. Pilots enable real-world deployment.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://studio.omnituum.com/"
              className="px-5 py-2.5 text-sm font-medium text-omni-teal hover:text-white transition-colors border border-omni-teal/30 rounded-xl hover:bg-omni-teal/10"
            >
              PQC Demo App
            </a>
            <a
              href="https://www.npmjs.com/package/@omnituum/pqc-shared"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-sm font-medium text-omni-violet hover:text-white transition-colors border border-omni-violet/30 rounded-xl hover:bg-omni-violet/10"
            >
              npm @omnituum/pqc-shared
            </a>
            <a
              href="https://github.com/omnituum/pqc-shared"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-sm font-medium text-gray-400 hover:text-white transition-colors border border-gray-500/30 rounded-xl hover:bg-gray-500/10"
            >
              GitHub Repository
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
