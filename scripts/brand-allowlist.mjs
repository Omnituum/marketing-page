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
export const BRAND_REVISION = 'e6252afde44c26c87503cf2971ca57ced3c9d93e';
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
  { source: 'exports/social/omnituum-github-social-preview-1280x640.png', destination: 'public/omnituum-share-card.png', sha256: '0a1f96abb47ccc1f499dd0ddd597d642df0a8dc31455b0f1e5af111961a20e77' },
].map(Object.freeze));
