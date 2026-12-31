import styled from 'styled-components';

export const Header = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing['3xl']};
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

export const Card = styled.article`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.md};
  min-width: 0;
  height: 100%;
  padding: ${({ theme }) => theme.spacing.xl};
  border-top: 3px solid ${({ theme }) => theme.colors.accent};
  background: ${({ theme }) => theme.colors.background};
  overflow-wrap: break-word;
  scroll-margin-top: calc(
    ${({ theme }) => theme.layout.headerHeight} + 1.5rem +
      env(safe-area-inset-top)
  );

  > a {
    margin-top: auto;
    padding-top: ${({ theme }) => theme.spacing.md};
  }
`;

export const CardNumber = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.accentDark};
`;

export const CardTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
`;

export const CardBody = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.base};
  color: ${({ theme }) => theme.colors.textMuted};
`;
