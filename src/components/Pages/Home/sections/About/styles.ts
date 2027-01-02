import styled from 'styled-components';

export const AboutRoot = styled.section`
  scroll-margin-top: ${({ theme }) => theme.layout.headerHeight};
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.onInk};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Portrait = styled.div`
  position: relative;
  min-height: min(56rem, 100svh);

  img {
    object-fit: cover;
    object-position: 50% 20%;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    min-height: 0;
    aspect-ratio: 4 / 5;
    max-height: 90svh;
  }
`;

export const Story = styled.div`
  display: grid;
  align-content: center;
  gap: ${({ theme }) => theme.spacing.lg};
  max-width: 44rem;
  padding: ${({ theme }) => theme.layout.sectionGap}
    ${({ theme }) => theme.layout.gutter};
  padding-left: clamp(2rem, 6vw, 6rem);

  h2 {
    max-width: 10ch;
    padding-bottom: ${({ theme }) => theme.spacing.md};
  }

  > p {
    max-width: 46ch;
    font-size: ${({ theme }) => theme.fontSizes.lead};
    line-height: 1.5;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding-left: ${({ theme }) => theme.layout.gutter};
  }
`;

export const Facts = styled.dl`
  margin: ${({ theme }) => theme.spacing.lg} 0 0;
`;

export const Fact = styled.div`
  display: grid;
  grid-template-columns: 8rem minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing.md};
  padding-block: ${({ theme }) => theme.spacing.md};
  border-top: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.ruleOnInk};

  dt {
    color: ${({ theme }) => theme.colors.onInkMuted};
  }

  dd {
    margin: 0;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 6.5rem minmax(0, 1fr);
  }
`;
