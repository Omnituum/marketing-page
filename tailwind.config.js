/** @type {import('tailwindcss').Config} */
// Colours, type, radii and elevation come only from the vendored Omnituum V1
// tokens (src/brand/v1/styles/*.css, semantic --om-* roles). The default
// Tailwind palette is replaced, not extended, so stock palette classes
// generate nothing; scripts/check-brand.mjs also rejects them. The theme is set
// statically by data-theme on <html>; no class-based dark variant is configured.
const role = (name) => `var(--om-${name})`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',
      // Backgrounds
      canvas: role('bg-canvas'),
      surface: role('bg-surface'),
      subtle: role('bg-subtle'),
      selected: role('bg-selected'),
      hover: role('bg-hover'),
      'input-bg': role('input-bg'),
      // Text
      fg: role('text-primary'),
      'fg-secondary': role('text-secondary'),
      'fg-disabled': role('text-disabled'),
      'fg-on-accent': role('text-on-accent'),
      'fg-placeholder': role('text-placeholder'),
      link: role('text-link'),
      error: role('text-error'),
      // Accent
      accent: role('accent-default'),
      'accent-icon': role('accent-large-and-icons'),
      'accent-hover': role('accent-hover'),
      // Borders
      'line-decorative': role('border-decorative'),
      'line-input': role('border-input'),
      'line-input-hover': role('border-input-hover'),
      'line-selected': role('border-selected'),
      'line-error': role('border-error'),
      focus: role('focus-ring'),
    },
    fontFamily: {
      display: role('font-family-display'),
      sans: role('font-family-sans'),
      mono: role('font-family-mono'),
    },
    borderRadius: {
      none: role('radius-none'),
      sm: role('radius-s'),
      DEFAULT: role('radius-m'),
      md: role('radius-m'),
      lg: role('radius-m'),
      xl: role('radius-l'),
      '2xl': role('radius-l'),
      full: role('radius-pill'),
    },
    boxShadow: {
      none: role('elevation-0'),
      sm: role('elevation-1'),
      DEFAULT: role('elevation-1'),
      md: role('elevation-2'),
      lg: role('elevation-2'),
      xl: role('elevation-3'),
      '2xl': role('elevation-3'),
    },
    extend: {
      maxWidth: { container: role('layout-container-max') },
      minHeight: { target: role('layout-target-min'), touch: role('layout-touch-target-min') },
      minWidth: { target: role('layout-target-min'), touch: role('layout-touch-target-min') },
      transitionDuration: { DEFAULT: '150ms' },
    },
  },
  plugins: [],
};
