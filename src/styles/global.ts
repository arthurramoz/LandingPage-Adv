import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  *, *::after, *::before {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: calc(
      ${({ theme }) => theme.layout.headerHeight} + env(safe-area-inset-top)
    );
    scroll-padding-bottom: calc(5.5rem + env(safe-area-inset-bottom));
  }

  @media (pointer: fine) {
    html {
      overscroll-behavior: none;
    }
  }

  body {
    min-height: 100vh;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: ${({ theme }) => theme.fontSizes.base};
    font-weight: ${({ theme }) => theme.fontWeights.regular};
    line-height: 1.7;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-weight: ${({ theme }) => theme.fontWeights.medium};
    line-height: 1.18;
    letter-spacing: -0.015em;
    color: ${({ theme }) => theme.colors.primary};
    text-wrap: balance;
  }

  p {
    text-wrap: pretty;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  ul, ol {
    list-style: none;
  }

  img {
    max-width: 100%;
    height: auto;
    display: block;
  }

  button, input, select, textarea {
    font: inherit;
    color: inherit;
    outline: none;
  }

  a, button, input, select, textarea {
    touch-action: manipulation;
    -webkit-tap-highlight-color: rgba(197, 165, 90, 0.25);
  }

  a {
    outline: none;
  }

  button {
    cursor: pointer;
    background: none;
    border: none;
  }

  input[type=number] {
    appearance: textfield;
  }

  :focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focusRing};
  }

  @media (forced-colors: active) {
    :focus-visible {
      outline: 2px solid Highlight;
      outline-offset: 2px;
    }
  }

  ::selection {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.white};
  }

  .sr-skip-link {
    position: fixed;
    top: calc(1rem + env(safe-area-inset-top));
    left: calc(1.5rem + env(safe-area-inset-left));
    z-index: ${({ theme }) => theme.zIndex.skipLink};
    padding: 0.75rem 1.5rem;
    border: 2px solid ${({ theme }) => theme.colors.primary};
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.colors.white};
    color: ${({ theme }) => theme.colors.primary};
    font-weight: ${({ theme }) => theme.fontWeights.medium};
    transform: translateY(calc(-100% - 2rem));
    transition: transform 0.2s ease;

    &:focus,
    &:focus-visible {
      transform: translateY(0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-delay: 0ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      transition-delay: 0ms !important;
      scroll-behavior: auto !important;
    }
  }
`;
