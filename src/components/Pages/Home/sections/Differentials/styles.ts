import styled from 'styled-components';

export const ShowcaseRoot = styled.section`
  position: relative;
  display: flex;
  align-items: stretch;
  min-height: 640px;
  padding-block: ${({ theme }) => theme.layout.sectionGap};
  background: ${({ theme }) => theme.colors.primaryDark};
  color: ${({ theme }) => theme.colors.plate};
  overflow: hidden;

  > div:last-child {
    position: relative;
    z-index: ${({ theme }) => theme.zIndex.raised};
    display: flex;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    min-height: auto;
  }
`;

export const BackgroundMedia = styled.div`
  position: absolute;
  inset: 0;
  z-index: ${({ theme }) => theme.zIndex.base};

  img {
    object-fit: cover;
    object-position: 50% 8%;
    opacity: 0.34;
  }
`;

export const Scrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.scrimEnd} 0%,
    ${({ theme }) => theme.colors.scrimMid} 55%,
    ${({ theme }) => theme.colors.scrimEnd} 100%
  );
`;

export const Inner = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing['3xl']};
  width: 100%;
`;

export const Heading = styled.h2`
  max-width: 18ch;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.section};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.08;
  color: ${({ theme }) => theme.colors.plate};
`;

export const BottomRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: ${({ theme }) => theme.spacing['2xl']};
  align-items: end;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: minmax(0, 1fr);
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

export const PillarList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const PillarButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: baseline;
  gap: ${({ theme }) => theme.spacing.md};
  min-height: 48px;
  padding-inline: ${({ theme }) => theme.spacing.xs};
  border-radius: ${({ theme }) => theme.radius.input};
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.2;
  text-align: left;
  color: ${({ theme, $active }) =>
    $active ? theme.colors.plate : theme.colors.onInkMuted};
  opacity: ${({ $active }) => ($active ? 1 : 0.6)};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  &:active {
    transform: translateY(1px);
  }
`;

export const PillarIndex = styled.span<{ $active: boolean }>`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-variant-numeric: tabular-nums;
  color: ${({ theme, $active }) =>
    $active ? theme.colors.accentOnInk : theme.colors.onInkMuted};
  visibility: ${({ $active }) => ($active ? 'visible' : 'hidden')};
`;

export const Caption = styled.p`
  justify-self: end;
  max-width: 38ch;
  font-size: ${({ theme }) => theme.fontSizes.md};
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.onInk};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    justify-self: start;
  }
`;
