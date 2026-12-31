export const theme = {
  colors: {
    primary: 'var(--color-ink)',
    primaryDark: 'var(--color-ink-dark)',
    primaryLight: 'var(--color-ink-2)',
    accent: 'var(--color-accent)',
    accentOnInk: 'var(--color-accent-on-ink)',
    accentSoft: 'var(--color-accent-soft)',
    accentInk: 'var(--color-accent-ink)',
    focus: 'var(--color-focus)',

    text: 'var(--color-ink-deep)',
    textMuted: 'var(--color-muted)',

    paper: 'var(--color-paper)',
    paper2: 'var(--color-paper-2)',
    paper3: 'var(--color-paper-3)',
    plate: 'var(--color-plate)',
    headerBg: 'var(--color-header-bg)',
    rule: 'var(--color-rule)',
    ruleStrong: 'var(--color-rule-strong)',
    ruleOnInk: 'var(--color-rule-on-ink)',
    onInk: 'var(--color-on-ink)',
    onInkMuted: 'var(--color-on-ink-muted)',
    glass: 'var(--color-glass)',
    glassDark: 'var(--color-glass-dark)',
    glassBorder: 'var(--color-glass-border)',
    scrimEnd: 'var(--color-scrim-end)',
    scrimMid: 'var(--color-scrim-mid)',
    scrimLight: 'var(--color-scrim-light)',
    frameOutline: 'var(--color-frame-outline)',

    error: 'var(--color-error)',
    success: 'var(--color-success)',
    whatsapp: 'var(--color-whatsapp)',
  },

  fonts: {
    display: 'var(--font-display)',
    body: 'var(--font-body)',
    outlier: 'var(--font-outlier)',
  },

  fontSizes: {
    xs: 'var(--text-xs)',
    sm: 'var(--text-sm)',
    md: 'var(--text-md)',
    lg: 'var(--text-lg)',
    xl: 'var(--text-xl)',
    '2xl': 'var(--text-2xl)',
    '3xl': 'var(--text-3xl)',
    lead: 'var(--text-lead)',
    title: 'var(--text-title)',
    section: 'var(--text-section)',
    displayS: 'var(--text-display-s)',
    display: 'var(--text-display)',
  },

  fontWeights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  spacing: {
    '3xs': 'var(--space-3xs)',
    '2xs': 'var(--space-2xs)',
    xs: 'var(--space-xs)',
    sm: 'var(--space-sm)',
    md: 'var(--space-md)',
    lg: 'var(--space-lg)',
    xl: 'var(--space-xl)',
    '2xl': 'var(--space-2xl)',
    '3xl': 'var(--space-3xl)',
    '4xl': 'var(--space-4xl)',
  },

  breakpoints: {
    mobile: '40rem',
    tablet: '60rem',
    desktop: '76rem',
  },

  radius: {
    card: 'var(--radius-card)',
    panel: 'var(--radius-panel)',
    input: 'var(--radius-input)',
    pill: 'var(--radius-pill)',
  },

  rules: {
    hair: 'var(--rule-hair)',
    bar: 'var(--rule-bar)',
  },

  shadows: {
    card: 'var(--shadow-card)',
    dropdown: 'var(--shadow-dropdown)',
    floating: 'var(--shadow-floating)',
    focus: 'var(--shadow-focus)',
    focusInset: 'var(--shadow-focus-inset)',
    focusError: 'var(--shadow-focus-error)',
  },

  transitions: {
    micro: 'var(--dur-micro) var(--ease-out)',
    short: 'var(--dur-short) var(--ease-out)',
    long: 'var(--dur-long) var(--ease-out)',
    toggle: 'var(--dur-short) var(--ease-in-out)',
  },

  layout: {
    container: 'var(--container)',
    gutter: 'var(--gutter)',
    gapColumns: 'var(--gap-columns)',
    sectionGapS: 'var(--section-gap-s)',
    sectionGap: 'var(--section-gap)',
    sectionGapL: 'var(--section-gap-l)',
    headerHeight: 'var(--header-height)',
  },

  zIndex: {
    base: 'var(--z-base)',
    raised: 'var(--z-raised)',
    dropdown: 'var(--z-dropdown)',
    sticky: 'var(--z-sticky)',
    stickyNav: 'var(--z-sticky-nav)',
    modal: 'var(--z-modal)',
    toast: 'var(--z-toast)',
    tooltip: 'var(--z-tooltip)',
  },
} as const;
