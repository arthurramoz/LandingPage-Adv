import styled from 'styled-components';

interface ToneProps {
  $tone: 'dark' | 'light';
}

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  max-width: 44rem;
`;

export const Eyebrow = styled.span<ToneProps>`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme, $tone }) =>
    $tone === 'light' ? theme.colors.accentLight : theme.colors.accentDark};
`;

export const Title = styled.h2<ToneProps>`
  font-size: ${({ theme }) => theme.fontSizes['3xl']};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.18;
  color: ${({ theme, $tone }) =>
    $tone === 'light' ? theme.colors.white : theme.colors.primary};
`;

export const Description = styled.p<ToneProps>`
  max-width: 38rem;
  font-size: ${({ theme }) => theme.fontSizes.md};
  color: ${({ theme, $tone }) =>
    $tone === 'light' ? theme.colors.onDark : theme.colors.textMuted};
`;
