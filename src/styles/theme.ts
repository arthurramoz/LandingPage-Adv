export const theme = {
  colors: {
    primary: '#1B2A4A',
    primaryLight: '#2D4A7A',
    primaryLighter: '#4A6FA5',
    primaryLightest: '#8BADD4',

    accent: '#C5A55A',
    accentLight: '#D4BC7C',
    accentLighter: '#E8DDB8',
    accentDark: '#A68A3E',

    text: '#1A1A1A',
    textMuted: '#5A5A5A',
    textLight: '#8A8A8A',

    background: '#FAFAF8',
    surface: '#F2F0EB',
    surfaceAlt: '#E8E5DD',
    border: '#D6D3CC',

    input: '#5A5A5A',
    placeholder: '#9D9D9E',

    error: '#DE3737',
    success: '#2DAC3E',
    warning: '#F59E0B',
    info: '#3B82F6',

    white: '#FFFFFF',
    black: '#000000',
    overlay: 'rgba(27, 42, 74, 0.85)',
  },

  fonts: {
    heading: "'Playfair Display', Georgia, serif",
    body: "'Inter', -apple-system, sans-serif",
  },

  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    md: '1.125rem',
    lg: '1.25rem',
    xl: '1.5rem',
    '2xl': '2rem',
    '3xl': '2.5rem',
    '4xl': '3rem',
    '5xl': '3.5rem',
  },

  fontWeights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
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

  shadows: {
    sm: '0 1px 3px rgba(0, 0, 0, 0.08)',
    md: '0 4px 12px rgba(0, 0, 0, 0.1)',
    lg: '0 8px 24px rgba(0, 0, 0, 0.12)',
    xl: '0 16px 48px rgba(0, 0, 0, 0.15)',
    card: '0 2px 8px rgba(27, 42, 74, 0.06)',
    cardHover: '0 8px 24px rgba(27, 42, 74, 0.12)',
    gold: '0 4px 16px rgba(197, 165, 90, 0.3)',
  },

  radius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    full: '9999px',
  },

  transitions: {
    fast: '0.15s ease',
    base: '0.25s ease',
    slow: '0.4s ease',
    spring: '0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  },

  maxWidth: '1200px',
} as const;
