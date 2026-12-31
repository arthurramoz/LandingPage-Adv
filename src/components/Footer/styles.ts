import styled from 'styled-components';

export const FooterRoot = styled.footer`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onDark};
  padding-top: ${({ theme }) => theme.spacing['4xl']};
  padding-bottom: env(safe-area-inset-bottom);
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: ${({ theme }) => theme.spacing['2xl']};
  padding-bottom: ${({ theme }) => theme.spacing['3xl']};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

export const Brand = styled.p`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  color: ${({ theme }) => theme.colors.white};
`;

export const Description = styled.p`
  max-width: 28rem;
  margin-top: ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.fontSizes.base};
`;

export const Socials = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.lg};
  font-size: 1.35rem;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 2.75rem;
    min-height: 2.75rem;
    border-radius: ${({ theme }) => theme.radius.sm};
    line-height: 0;
    color: ${({ theme }) => theme.colors.accentLight};
  }
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
  min-width: 0;
  overflow-wrap: break-word;
  font-size: ${({ theme }) => theme.fontSizes.base};
`;

export const ColumnTitle = styled.h2`
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accentLight};
`;

export const FooterLink = styled.a`
  color: ${({ theme }) => theme.colors.white};
  overflow-wrap: anywhere;
  border-radius: ${({ theme }) => theme.radius.sm};
`;

export const Bottom = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.onDarkLine};
  padding: ${({ theme }) => theme.spacing.lg} 0;
  font-size: ${({ theme }) => theme.fontSizes.xs};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding-bottom: 5.5rem;
  }
`;

export const BottomInner = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
`;
