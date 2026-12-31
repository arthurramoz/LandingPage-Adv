import styled from 'styled-components';

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing['3xl']};
  align-items: start;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
  }
`;

export const List = styled.ol`
  border-top: 1px solid ${({ theme }) => theme.colors.onDarkLine};
`;

export const Item = styled.li`
  border-bottom: 1px solid ${({ theme }) => theme.colors.onDarkLine};
`;

export const ItemRow = styled.div`
  display: grid;
  grid-template-columns: 3rem 1fr;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.xl} 0;
`;

export const ItemContent = styled.div`
  min-width: 0;
  overflow-wrap: break-word;
`;

export const ItemNumber = styled.span`
  padding-top: 0.35rem;
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.accentLight};
`;

export const ItemTitle = styled.h3`
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes['2xl']};
  color: ${({ theme }) => theme.colors.white};
`;

export const ItemBody = styled.p`
  max-width: 34rem;
  font-size: ${({ theme }) => theme.fontSizes.base};
`;
