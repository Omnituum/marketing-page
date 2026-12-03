/**
 * Reviewed trust anchor for the vendored Omnituum brand files.
 *
 * This file, not src/brand/v1/PROVENANCE.json, is the reference that
 * scripts/check-brand.mjs and scripts/sync-brand.mjs trust:
 *   - BRAND_REVISION pins the canonical brand commit (full sha, never a branch
 *     or tag). Advancing it is a deliberate, reviewed change to this file.
 *   - ALLOWLIST fixes every permitted source path, destination path and the
 *     reviewed sha256 of the file at BRAND_REVISION.
 *   - ALLOWED_DERIVATIONS lists the only transformations a manifest entry may
 *     declare. Today that is "none": every file is copied byte-for-byte.
 *
 * What this establishes: the vendored files equal the files reviewed at the
 * pinned brand revision. It does not authenticate the brand repository itself;
 * a change to this file must be reviewed like any other provenance change.
 */
export const BRAND_REVISION = '4b32f02adf9d4e1aa4becb5956aecb814e28b752';
export const BRAND_RELEASE = '1.0.0-rc';
export const ALLOWED_DERIVATIONS = Object.freeze(['none']);

export const ALLOWLIST = Object.freeze([
  { source: 'design-system/styles/tokens.css', destination: 'src/brand/v1/styles/tokens.css', sha256: 'b3dc38e69364ef0b1fae5fa67ad0d66420cb6a55eaf2eef7df1e029b5ef4f653' },
  { source: 'design-system/styles/light.css', destination: 'src/brand/v1/styles/light.css', sha256: '1b51e7f58dc4ba817a615c035dcf5aab1174af7c1c8fc4364686972b6f3c700a' },
  { source: 'design-system/styles/dark.css', destination: 'src/brand/v1/styles/dark.css', sha256: '86d9efa8d8c4dc60e67993dc0f8268940fa278c097d85b8ff3613dafcc8bb5d6' },
  { source: 'brand/logo/v1/omnituum-mark-flat-dark.svg', destination: 'src/brand/v1/logo/omnituum-mark-flat-dark.svg', sha256: '3337f6e013303dee0212cc3eceae899be6f4128b0859dd1b34f94c6ab2b78e0d' },
  { source: 'brand/logo/v1/omnituum-lockup-horizontal-dark.svg', destination: 'src/brand/v1/logo/omnituum-lockup-horizontal-dark.svg', sha256: '77da4af8383a8b8042ba9c0352eb8080b575704de165d51eded2545a1fc450dd' },
  { source: 'exports/web/favicon.ico', destination: 'public/favicon.ico', sha256: '0fa95160cd3106d757740a74a1f257b64381cceecc4f7f2773004a06cb1bcebb' },
  { source: 'exports/web/favicon.svg', destination: 'public/favicon.svg', sha256: 'f1d2870243e76d451b782ba31cc8d6d9d7b4901063db4e91b1c28ad407589e6b' },
  { source: 'exports/web/favicon-16.png', destination: 'public/favicon-16.png', sha256: 'f47b13c66898436281ccf524012405d0341b0d72de4ba138f73362eb47a39755' },
  { source: 'exports/web/favicon-32.png', destination: 'public/favicon-32.png', sha256: '0b7b7b328d1e01aa9047edb62f27a1ba9b18ad2392511d90cc5b74902fcaf980' },
  { source: 'exports/web/favicon-48.png', destination: 'public/favicon-48.png', sha256: 'e755117343172e182b38d5c0596fa3742328fe7da2f078f3deab71d34bcf5743' },
  { source: 'exports/web/apple-touch-icon.png', destination: 'public/apple-touch-icon.png', sha256: '3bc9976a2a510ebfd221253548816ba1d7a8943772588a8c8d5f96a7dd692ea9' },
  { source: 'exports/web/android-chrome-192.png', destination: 'public/android-chrome-192.png', sha256: 'a8181adbfa18c875df5c5a0d4898b94d9e910cd9663e20aab6e004c21f8872f8' },
  { source: 'exports/web/android-chrome-512.png', destination: 'public/android-chrome-512.png', sha256: '809a0f56ac839310c24bdc558fb2c591f232cf27c3e4ea8eb260a1686a7edf3c' },
  // Open Graph image (1200 x 630); replaces the 1280 x 640 GitHub social preview.
  { source: 'exports/web/omnituum-og-image-1200x630.png', destination: 'public/omnituum-og-image-1200x630.png', sha256: '6894109b84ee62d01ec161044a78055ddad1203ab3aebee3f62a7713ba9e9cb6' },
  // Web fonts: full-glyph static WOFF2 instances, each shipped beside its OFL 1.1 licence.
  { source: 'exports/web/fonts/inter/Inter-400.woff2', destination: 'public/fonts/inter/Inter-400.woff2', sha256: 'bcbeebd42959db2525e77e128008ecd36ea2bdf7f53b3324a7d9fac4dac31fe9' },
  { source: 'exports/web/fonts/inter/Inter-500.woff2', destination: 'public/fonts/inter/Inter-500.woff2', sha256: '12c34c2ef7655774c8110bef9ff5999766a1e17bfe811fe21598ebc416c13bc2' },
  { source: 'exports/web/fonts/inter/Inter-600.woff2', destination: 'public/fonts/inter/Inter-600.woff2', sha256: '6ae68ea7873e9aaa2e25e88b20125b2b591325ef18ffef30813aba0faee0b6b6' },
  { source: 'exports/web/fonts/inter/OFL.txt', destination: 'public/fonts/inter/OFL.txt', sha256: '5b9321a4298cfeb6b34354164a1c3afc3db114569984c502b9b35d988fd58c57' },
  { source: 'exports/web/fonts/jetbrains-mono/JetBrainsMono-400.woff2', destination: 'public/fonts/jetbrains-mono/JetBrainsMono-400.woff2', sha256: 'a37c4bed29b5e6457c6469ad19480356ea58d3caad4708581c51d4c3fc299081' },
  { source: 'exports/web/fonts/jetbrains-mono/OFL.txt', destination: 'public/fonts/jetbrains-mono/OFL.txt', sha256: 'b2fe5e8987594e9ffd1d2ca52a2f5d73eb8335243893c5d6254b5ad69269591d' },
].map(Object.freeze));
