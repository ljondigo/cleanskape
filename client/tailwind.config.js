/** @type {import('tailwindcss').Config} */

/**
 * Klean Compound brand palette.
 * Values were sampled from the supplied business card (average of each colour
 * cluster), then adjusted only where needed for WCAG contrast:
 *   navy   #072341  card background / wordmark navy
 *   teal   #2AA2AD  card accent / swooshes
 *   teal-* lighter / deeper variations present on the card
 *   ink    #0E7A87  teal darkened for text on white (5.0:1 on #FFF)
 *
 * This is the ONLY place raw HEX values for brand colours live. Components use
 * the semantic tokens below (primary, secondary, surface-*, ...) and the CSS in
 * index.css reads them through theme().
 */
const brand = {
  navy: '#072341',
  navyLight: '#0F3659', // raised navy surfaces / hover on navy
  navyDeep: '#05192F', // pressed states, footer base
  teal: '#2AA2AD',
  tealLight: '#58B6BC',
  tealDeep: '#19909E',
  tealInk: '#0E7A87', // teal that is safe for text on light backgrounds
  tealTint: '#D9F0F2',
  tealMist: '#EAF6F7',
  slate: '#4A5E70', // secondary text
  slateLight: '#7A8D9A',
  white: '#FFFFFF',
  mist: '#F3F7F7', // soft neutral background
};

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand,

        // ---- Semantic tokens (names kept from the original design system) ----
        // Primary = deep navy: headings, nav, footer, primary buttons
        primary: brand.navy,
        'on-primary': brand.white,
        'primary-container': brand.navyLight,
        'on-primary-container': '#BFE7EA',
        'primary-fixed': '#BFE7EA',
        'primary-fixed-dim': brand.tealLight,
        'on-primary-fixed': brand.navy,
        'on-primary-fixed-variant': brand.navyLight,
        'inverse-primary': brand.tealLight,

        // Secondary = teal: actions, highlights, icons, links
        secondary: brand.tealInk,
        'on-secondary': brand.white,
        'secondary-container': brand.teal,
        'on-secondary-container': brand.navy,
        'secondary-fixed': brand.tealTint,
        'secondary-fixed-dim': brand.tealLight,
        'on-secondary-fixed': brand.navy,
        'on-secondary-fixed-variant': brand.tealInk,

        // Tertiary = slate blue: quiet supporting accents
        tertiary: '#3D5A73',
        'on-tertiary': brand.white,
        'tertiary-container': '#26405A',
        'on-tertiary-container': '#9CB4C8',
        'tertiary-fixed': '#E3EBF1',
        'tertiary-fixed-dim': '#C3D2DE',
        'on-tertiary-fixed': brand.navy,
        'on-tertiary-fixed-variant': '#26405A',

        // Surfaces: white-dominant with a soft cool neutral
        background: brand.white,
        'on-background': '#0A2036',
        surface: brand.white,
        'surface-bright': brand.white,
        'surface-dim': '#D3DDDF',
        'surface-tint': brand.tealDeep,
        'surface-container-lowest': brand.white,
        'surface-container-low': brand.mist,
        'surface-container': '#EAF1F2',
        'surface-container-high': '#E1EAEC',
        'surface-container-highest': '#D8E3E6',
        'surface-variant': '#C9D6DE',
        'on-surface': '#0A2036',
        'on-surface-variant': brand.slate,
        'inverse-surface': brand.navy,
        'inverse-on-surface': '#EAF1F2',

        // Lines
        outline: brand.slateLight,
        'outline-variant': '#D3DEE2',

        // Feedback
        error: '#ba1a1a',
        'on-error': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg: '0.5rem',
        xl: '0.625rem',
        '2xl': '0.875rem',
        '3xl': '1rem',
        full: '9999px',
      },
      spacing: {
        base: '8px',
        xs: '4px',
        sm: '12px',
        md: '24px',
        lg: '48px',
        xl: '80px',
        gutter: '24px',
        'margin-mobile': '16px',
        'margin-desktop': '64px',
      },
      fontFamily: {
        'headline-md': ['Plus Jakarta Sans', 'sans-serif'],
        'headline-lg': ['Plus Jakarta Sans', 'sans-serif'],
        'label-md': ['Work Sans', 'sans-serif'],
        'body-md': ['Work Sans', 'sans-serif'],
        'body-lg': ['Work Sans', 'sans-serif'],
        'display-lg': ['Plus Jakarta Sans', 'sans-serif'],
      },
      fontSize: {
        'headline-md': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'headline-lg': ['32px', { lineHeight: '40px', fontWeight: '600' }],
        'label-md': ['14px', { lineHeight: '20px', letterSpacing: '0.05em', fontWeight: '600' }],
        'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'body-lg': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.02em', fontWeight: '700' }],
      },
    },
  },
  plugins: [],
};
