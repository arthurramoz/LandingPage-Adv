import styled from 'styled-components';

export const StyledLink = styled.a<{ $tone: 'dark' | 'light' }>`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  line-height: 1;
  white-space: nowrap;
  color: ${({ theme, $tone }) =>
    $tone === 'light' ? theme.colors.accentOnInk : theme.colors.accent};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  &:active {
    transform: translateY(1px);
  }
`;
