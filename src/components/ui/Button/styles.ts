import styled, { css } from 'styled-components';

export type ButtonTone = 'dark' | 'light';

const base = css<{ $tone: ButtonTone }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 56px;
  padding: 0 1.75rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme, $tone }) =>
    $tone === 'dark' ? theme.colors.ink : theme.colors.onInk};
  color: ${({ theme, $tone }) =>
    $tone === 'dark' ? theme.colors.onInk : theme.colors.ink};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  line-height: 1;
  white-space: nowrap;
  transition:
    transform ${({ theme }) => theme.transitions.micro},
    background-color ${({ theme }) => theme.transitions.short},
    color ${({ theme }) => theme.transitions.short};

  &:focus-visible {
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

export const StyledAnchor = styled.a<{ $tone: ButtonTone }>`
  ${base}
`;

export const StyledButton = styled.button<{ $tone: ButtonTone }>`
  ${base}
`;
