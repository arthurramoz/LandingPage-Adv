export const theme = {
  colors: {
    paper: 'var(--color-paper)',
    paper2: 'var(--color-paper-2)',
    plate: 'var(--color-plate)',
    ink: 'var(--color-ink)',
    inkDark: 'var(--color-ink-dark)',
    text: 'var(--color-text)',
    textMuted: 'var(--color-muted)',
    onInk: 'var(--color-on-ink)',
    onInkMuted: 'var(--color-on-ink-muted)',
    thread: 'var(--color-thread)',
    threadOnInk: 'var(--color-thread-on-ink)',
    rule: 'var(--color-rule)',
    ruleStrong: 'var(--color-rule-strong)',
    ruleOnInk: 'var(--color-rule-on-ink)',
    error: 'var(--color-error)',
    success: 'var(--color-success)',
  },

  fonts: {
    display: 'var(--font-display)',
    body: 'var(--font-body)',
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
    panel: 'var(--radius-panel)',
    input: 'var(--radius-input)',
    pill: 'var(--radius-pill)',
  },

  rules: {
    hair: 'var(--rule-hair)',
  },

  shadows: {
    panel: 'var(--shadow-panel)',
    floating: 'var(--shadow-floating)',
    focus: 'var(--shadow-focus)',
    focusInset: 'var(--shadow-focus-inset)',
    focusError: 'var(--shadow-focus-error)',
  },

  transitions: {
    micro: 'var(--dur-micro) var(--ease-out)',
    short: 'var(--dur-short) var(--ease-out)',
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
    raised: 'var(--z-raised)',
    sticky: 'var(--z-sticky)',
    stickyNav: 'var(--z-sticky-nav)',
    toast: 'var(--z-toast)',
  },
} as const;
