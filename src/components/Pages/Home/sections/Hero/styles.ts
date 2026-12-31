import styled from 'styled-components';

export const HeroRoot = styled.section`
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 100svh;
  padding-top: calc(
    ${({ theme }) => theme.layout.headerHeight} +
      ${({ theme }) => theme.spacing['2xl']}
  );
  padding-bottom: ${({ theme }) => theme.spacing['2xl']};
  background: ${({ theme }) => theme.colors.primaryDark};
  color: ${({ theme }) => theme.colors.plate};
  overflow: hidden;

  > div:last-child {
    position: relative;
    z-index: ${({ theme }) => theme.zIndex.raised};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    min-height: 88svh;
    padding-bottom: ${({ theme }) => theme.spacing.xl};
  }
`;

export const BackgroundLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: ${({ theme }) => theme.zIndex.base};

  img {
    object-fit: cover;
    object-position: 68% 18%;
  }
`;

export const ScrimLayer = styled.div`
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      90deg,
      ${({ theme }) => theme.colors.scrimEnd} 0%,
      ${({ theme }) => theme.colors.scrimMid} 44%,
      ${({ theme }) => theme.colors.scrimLight} 76%,
      transparent 100%
    ),
    linear-gradient(
      180deg,
      ${({ theme }) => theme.colors.scrimMid} 0%,
      transparent 24%,
      transparent 68%,
      ${({ theme }) => theme.colors.scrimEnd} 100%
    );
`;

export const BottomGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
  gap: ${({ theme }) => theme.spacing['2xl']};
  align-items: end;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: minmax(0, 1fr);
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

export const ContentStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  min-width: 0;
`;

export const Title = styled.h1`
  max-width: 14ch;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.display};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.05;
  letter-spacing: var(--tracking-display);
  color: ${({ theme }) => theme.colors.plate};
  overflow-wrap: break-word;
  min-width: 0;
`;

export const Description = styled.p`
  max-width: 44ch;
  font-size: ${({ theme }) => theme.fontSizes.lead};
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.onInk};
`;

export const WidgetCard = styled.aside`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  justify-self: end;
  width: 100%;
  max-width: 440px;
  padding: ${({ theme }) => theme.spacing.lg};
  border: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.glassBorder};
  border-radius: ${({ theme }) => theme.radius.card};
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(18px);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    justify-self: start;
    max-width: 100%;
  }
`;

export const WidgetHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const WidgetLabel = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.plate};
`;

export const WidgetControls = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing['2xs']};
`;

export const WidgetStepButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.glassBorder};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.glass};
  color: ${({ theme }) => theme.colors.plate};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  &:active {
    transform: translateY(1px);
  }
`;

export const WidgetPill = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 54px;
  padding: 0 ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.plate};
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  text-align: center;

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  &:active {
    transform: translateY(1px);
  }
`;
