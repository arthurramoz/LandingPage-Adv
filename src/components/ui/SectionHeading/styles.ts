import styled, { css } from 'styled-components';

interface ToneProps {
  $tone: 'dark' | 'light';
}

export const Wrapper = styled.div<{ $layout: 'stack' | 'split' }>`
  display: grid;
  gap: ${({ theme }) => theme.spacing.md};

  ${({ $layout, theme }) =>
    $layout === 'split'
      ? css`
          grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
          gap: ${theme.layout.gapColumns};
          align-items: end;

          @media (max-width: ${theme.breakpoints.tablet}) {
            grid-template-columns: minmax(0, 1fr);
            gap: ${theme.spacing.md};
          }
        `
      : css`
          grid-template-columns: minmax(0, 1fr);
        `}
`;

export const Title = styled.h2<ToneProps>`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.section};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.08;
  letter-spacing: var(--tracking-display);
  color: ${({ theme, $tone }) =>
    $tone === 'light' ? theme.colors.plate : theme.colors.primary};
  overflow-wrap: break-word;
  min-width: 0;
`;

export const Description = styled.p<ToneProps>`
  max-width: 48ch;
  font-size: ${({ theme }) => theme.fontSizes.lead};
  line-height: 1.5;
  color: ${({ theme, $tone }) =>
    $tone === 'light' ? theme.colors.onInkMuted : theme.colors.textMuted};
`;
