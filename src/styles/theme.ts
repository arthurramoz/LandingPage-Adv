export const theme = {
  colors: {
    primary: '#1B2A4A',
    primaryLight: '#2D4A7A',
    primaryLighter: '#4A6FA5',
    primaryLightest: '#8BADD4',

    accent: '#C5A55A',
    accentLight: '#D4BC7C',
    accentLighter: '#E8DDB8',
    accentDark: '#7D6423',

    text: '#141A24',
    textMuted: '#3B4252',
    textLight: '#5C6475',

    background: '#FAFAF8',
    surface: '#F2F0EB',
    surfaceAlt: '#E8E5DD',
    border: '#D6D3CC',

    input: '#141A24',
    placeholder: '#646B7A',

    error: '#C52828',
    success: '#1B7A2B',
    warning: '#B45309',
    info: '#1D4ED8',
    whatsapp: '#1B8742',
    whatsappDark: '#166D35',

    white: '#FFFFFF',
    black: '#000000',

    onDark: 'rgba(255, 255, 255, 0.9)',
    onDarkLine: 'rgba(255, 255, 255, 0.18)',
    overlay: 'rgba(27, 42, 74, 0.55)',
  },

  fonts: {
    heading: "var(--font-lora), Georgia, 'Times New Roman', serif",
    body: "var(--font-dm-sans), -apple-system, 'Segoe UI', sans-serif",
  },

  fontSizes: {
    xs: '0.875rem',
    sm: '1rem',
    base: '1.0625rem',
    md: '1.1875rem',
    lg: '1.3125rem',
    xl: '1.5rem',
    '2xl': 'clamp(1.5rem, 2.2vw, 1.875rem)',
    '3xl': 'clamp(2.125rem, 3.6vw, 3rem)',
    '4xl': 'clamp(2.5rem, 4.5vw, 3.75rem)',
    display: 'clamp(2.75rem, 5.4vw, 4.5rem)',
  },

  fontWeights: {
    light: 400,
    regular: 400,
    medium: 500,
    semibold: 600,
  },

  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
    '4xl': '6rem',
    '5xl': '8rem',
  },

  breakpoints: {
    mobile: '480px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1280px',
    ultraWide: '1440px',
  },

  radius: {
    sm: '2px',
    md: '4px',
    full: '9999px',
  },

  shadows: {
    focusRing: '0 0 0 3px rgba(197, 165, 90, 0.55)',
    focusInset: '0 2px 0 0 #1B2A4A',
    focusError: '0 2px 0 0 #C52828',
    floating: '0 4px 14px rgba(27, 135, 66, 0.35)',
  },

  transitions: {
    fast: '0.15s ease',
    base: '0.25s ease',
    slow: '0.5s ease',
    smooth: '0.6s cubic-bezier(0.22, 1, 0.36, 1)',
  },

  layout: {
    maxWidth: '1240px',
    headerHeight: '84px',
  },

  zIndex: {
    base: 1,
    header: 100,
    overlay: 200,
    drawer: 210,
    floating: 90,
    skipLink: 1000,
  },
} as const;
