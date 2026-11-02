import styled from 'styled-components';

export const StyledArrowLink = styled.a<{ $tone: 'dark' | 'light' }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme, $tone }) =>
    $tone === 'light' ? theme.colors.white : theme.colors.primary};

  svg {
    transition: transform ${({ theme }) => theme.transitions.base};
  }

  &:hover svg {
    transform: translateX(4px);
  }
`;
