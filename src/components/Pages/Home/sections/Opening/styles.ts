import styled from 'styled-components';

const KNOT_SIZE = '1.375rem';
const BESIDE_THREAD = '2.875rem';

export const Stage = styled.div`
  position: relative;
  isolation: isolate;
  background: ${({ theme }) => theme.colors.ink};
`;

export const Backdrop = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
`;

export const Canvas = styled.canvas`
  position: sticky;
  top: 0;
  display: block;
  width: 100%;
  height: 100lvh;
`;

export const Hero = styled.section`
  display: flex;
  align-items: flex-end;
  min-height: 100svh;
  padding-block: calc(${({ theme }) => theme.layout.headerHeight} + 1rem)
    ${({ theme }) => theme.spacing['2xl']};
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.onInk};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding-bottom: ${({ theme }) => theme.spacing.xl};
  }
`;

export const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing['2xl']};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${({ theme }) => theme.spacing.lg};
  }
`;

export const Aside = styled.div`
  display: grid;
  justify-items: start;
  flex: 0 0 21rem;
  gap: ${({ theme }) => theme.spacing.lg};
  padding-bottom: 0.5rem;

  p {
    color: ${({ theme }) => theme.colors.onInkMuted};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-basis: auto;
    max-width: 30rem;
  }
`;

export const Bridge = styled.section`
  display: flex;
  align-items: center;
  min-height: 95svh;
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.onInk};
`;

export const BridgeText = styled.p`
  position: relative;
  z-index: 2;
  max-width: 21ch;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.section};
  line-height: 1.08;
  letter-spacing: -0.02em;

  span {
    display: block;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding-left: ${BESIDE_THREAD};
  }
`;

export const Sheet = styled.section`
  display: flex;
  align-items: flex-end;
  min-height: 100lvh;
  padding-block: calc(${({ theme }) => theme.layout.headerHeight} + 2rem)
    ${({ theme }) => theme.spacing['2xl']};
  background: ${({ theme }) => theme.colors.paper};
`;

export const SheetContent = styled.div`
  position: relative;
  z-index: 2;
  display: grid;
  gap: clamp(3rem, 13vh, 8.5rem);

  h2 {
    order: 1;
    max-width: 11ch;
    font-size: ${({ theme }) => theme.fontSizes.display};
    line-height: 0.96;

    @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
      order: 0;
      padding-left: ${BESIDE_THREAD};
    }
  }
`;

export const StepList = styled.ol`
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: minmax(0, 1fr);
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

export const Track = styled.span`
  position: absolute;
  inset: 0 0 auto;
  height: ${KNOT_SIZE};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    inset: 0 auto 0 0;
    width: ${KNOT_SIZE};
    height: auto;
  }
`;

export const Knot = styled.span`
  width: ${KNOT_SIZE};
  height: ${KNOT_SIZE};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.ink};
`;

export const Step = styled.li`
  display: grid;
  align-content: start;
  gap: ${({ theme }) => theme.spacing.sm};

  h3 {
    margin-top: ${({ theme }) => theme.spacing.md};
    font-size: ${({ theme }) => theme.fontSizes.xl};
  }

  p {
    max-width: 30ch;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: ${KNOT_SIZE} minmax(0, 1fr);
    gap: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.lg};
    align-items: center;

    h3 {
      margin-top: 0;
    }

    p {
      grid-column: 2;
      max-width: 42ch;
    }
  }
`;
