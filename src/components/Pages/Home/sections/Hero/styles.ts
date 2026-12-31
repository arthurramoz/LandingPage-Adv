import styled from 'styled-components';

export const HeroRoot = styled.section`
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  padding-top: calc(
    ${({ theme }) => theme.layout.headerHeight} + env(safe-area-inset-top)
  );
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onDark};

  > div {
    display: flex;
    flex: 1;
    flex-direction: column;
  }
`;

export const Inner = styled.div`
  display: grid;
  flex: 1;
  grid-template-columns: 1.15fr 0.85fr;
  gap: ${({ theme }) => theme.spacing['3xl']};
  align-items: stretch;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing['2xl']};
  padding: ${({ theme }) => theme.spacing['3xl']} 0;
`;

export const Text = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
`;

export const Title = styled.h1`
  max-width: 15ch;
  font-size: ${({ theme }) => theme.fontSizes.display};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.12;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.white};
`;

export const Description = styled.p`
  max-width: 36rem;
  font-size: ${({ theme }) => theme.fontSizes.md};
  line-height: 1.65;
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md};
`;

export const Tagline = styled.p`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-style: italic;
  color: ${({ theme }) => theme.colors.accentLight};
`;

export const Media = styled.div`
  position: relative;
  min-height: 28rem;
  margin-top: ${({ theme }) => theme.spacing['3xl']};
  overflow: hidden;

  img {
    object-fit: cover;
    object-position: 50% 20%;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    order: -1;
    margin-top: ${({ theme }) => theme.spacing.xl};
    min-height: 22rem;
  }
`;

export const FooterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.lg};
  padding: ${({ theme }) => theme.spacing.lg} 0;
  border-top: 1px solid ${({ theme }) => theme.colors.onDarkLine};
  font-size: ${({ theme }) => theme.fontSizes.sm};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const QuickLinks = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xl};

  a {
    display: inline-flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.sm};
    font-weight: ${({ theme }) => theme.fontWeights.medium};
    color: ${({ theme }) => theme.colors.white};
  }
`;

export const FooterNote = styled.p`
  max-width: 24rem;
  font-size: ${({ theme }) => theme.fontSizes.xs};
`;

export const ScrollHint = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;
