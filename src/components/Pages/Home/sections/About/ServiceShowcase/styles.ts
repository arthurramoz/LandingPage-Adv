import styled from 'styled-components';

export const ShowcaseGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing['2xl']};
  align-items: stretch;
  margin-top: ${({ theme }) => theme.spacing['3xl']};
  padding-top: ${({ theme }) => theme.spacing['2xl']};
  border-top: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.rule};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: minmax(0, 1fr);
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

export const MediaBox = styled.div<{ $zoom?: boolean }>`
  position: relative;
  min-height: 460px;
  border-radius: ${({ theme }) => theme.radius.card};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.paper2};

  img {
    object-fit: cover;
    transform: ${({ $zoom }) => ($zoom ? 'scale(1.24)' : 'none')};
    transform-origin: 62% 24%;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    min-height: 320px;
  }
`;

export const SlideBody = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.xl};
  min-width: 0;
  padding-block: ${({ theme }) => theme.spacing.sm};
`;

export const SlideTitle = styled.h3`
  max-width: 24ch;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.15;
  color: ${({ theme }) => theme.colors.primary};
`;

export const SlideLead = styled.p`
  margin-top: ${({ theme }) => theme.spacing.sm};
  max-width: 48ch;
  font-size: ${({ theme }) => theme.fontSizes.md};
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const FeatureRows = styled.ul`
  margin-top: ${({ theme }) => theme.spacing.xl};
  border-top: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.rule};
`;

export const FeatureRow = styled.li`
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing.md};
  align-items: start;
  padding-block: ${({ theme }) => theme.spacing.md};
  border-bottom: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.rule};

  strong {
    display: block;
    font-size: ${({ theme }) => theme.fontSizes.md};
    font-weight: ${({ theme }) => theme.fontWeights.semibold};
    color: ${({ theme }) => theme.colors.primary};
  }

  p {
    margin-top: ${({ theme }) => theme.spacing['2xs']};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    line-height: 1.5;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export const FeatureIcon = styled.span`
  display: inline-flex;
  margin-top: ${({ theme }) => theme.spacing['3xs']};
  color: ${({ theme }) => theme.colors.accent};
`;

export const CheckList = styled.ul`
  margin-top: ${({ theme }) => theme.spacing.xl};
  border-top: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.rule};

  li {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.sm};
    padding-block: ${({ theme }) => theme.spacing.sm};
    border-bottom: ${({ theme }) => theme.rules.hair} solid
      ${({ theme }) => theme.colors.rule};
    font-size: ${({ theme }) => theme.fontSizes.sm};
    font-weight: ${({ theme }) => theme.fontWeights.medium};
    color: ${({ theme }) => theme.colors.primary};
  }

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.accent};
  }
`;

export const ControlsBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  padding-top: ${({ theme }) => theme.spacing.md};
`;

export const Counter = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const NavButtons = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const PrevButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.input};
  color: ${({ theme }) => theme.colors.primary};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  &:active {
    transform: translateY(1px);
  }
`;

export const NextButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radius.input};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.plate};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  &:active {
    transform: translateY(1px);
  }
`;
