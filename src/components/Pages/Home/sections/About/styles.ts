import styled from 'styled-components';

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: ${({ theme }) => theme.spacing['3xl']};
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
  }
`;

export const ImageBlock = styled.div`
  position: relative;
  padding: 0 0 ${({ theme }) => theme.spacing.xl}
    ${({ theme }) => theme.spacing.xl};

  &::before {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 55%;
    height: 55%;
    background: ${({ theme }) => theme.colors.accentLighter};
  }
`;

export const ImageFrame = styled.div`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;

  img {
    object-fit: cover;
  }
`;

export const TextColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  max-width: 40rem;
  font-size: ${({ theme }) => theme.fontSizes.base};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const Highlights = styled.ul`
  max-width: 40rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  li {
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.md};
    padding: ${({ theme }) => theme.spacing.md} 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    font-size: ${({ theme }) => theme.fontSizes.base};
    font-weight: ${({ theme }) => theme.fontWeights.medium};
    color: ${({ theme }) => theme.colors.text};
  }

  svg {
    flex-shrink: 0;
    font-size: 1.25rem;
    color: ${({ theme }) => theme.colors.accentDark};
  }
`;

export const StatsRow = styled.div`
  margin-top: ${({ theme }) => theme.spacing['4xl']};
`;

export const StatsTitle = styled.h3`
  padding-bottom: ${({ theme }) => theme.spacing.md};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  font-size: ${({ theme }) => theme.fontSizes.lg};
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const StatItem = styled.div`
  padding: ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.lg};
  border-left: 1px solid ${({ theme }) => theme.colors.border};

  &:first-child {
    padding-left: 0;
    border-left: none;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    &:nth-child(odd) {
      padding-left: 0;
      border-left: none;
    }
  }
`;

export const StatValue = styled.p`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes['4xl']};
  font-weight: ${({ theme }) => theme.fontWeights.light};
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: ${({ theme }) => theme.colors.primary};
`;

export const StatLabel = styled.p`
  margin-top: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`;
