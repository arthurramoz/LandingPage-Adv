import styled from 'styled-components';

export const OverviewGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 4.5fr) minmax(0, 7.5fr);
  gap: ${({ theme }) => theme.spacing['2xl']};
  align-items: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: minmax(0, 1fr);
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

export const Title = styled.h2`
  max-width: 16ch;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.section};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.08;
  color: ${({ theme }) => theme.colors.primary};
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
  margin-top: ${({ theme }) => theme.spacing.xl};
  padding-top: ${({ theme }) => theme.spacing.lg};
  border-top: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.rule};
`;

export const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing['2xs']};
`;

export const StatValue = styled.p`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  font-variant-numeric: tabular-nums;
  line-height: 1;
  color: ${({ theme }) => theme.colors.primary};
`;

export const StatLabel = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const BioColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  min-width: 0;

  > p {
    max-width: 60ch;
    font-size: ${({ theme }) => theme.fontSizes.md};
    line-height: 1.65;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export const FeaturesBox = styled.div`
  margin-top: ${({ theme }) => theme.spacing.lg};
  border-top: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.rule};
  border-bottom: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.rule};
`;

export const FeatureHeader = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 54px;
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.primary};
  text-align: left;
  border-radius: ${({ theme }) => theme.radius.input};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focusInset};
  }
`;

export const FeatureList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  padding-bottom: ${({ theme }) => theme.spacing.lg};
  padding-left: ${({ theme }) => theme.spacing.md};
  list-style: disc;

  li {
    font-size: ${({ theme }) => theme.fontSizes.sm};
    line-height: 1.55;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;
