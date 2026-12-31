import styled from 'styled-components';

export const StyledArrowLink = styled.a<{ $tone: 'dark' | 'light' }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme, $tone }) =>
    $tone === 'light' ? theme.colors.white : theme.colors.primary};
`;
