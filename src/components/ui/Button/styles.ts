import styled, { css, DefaultTheme } from 'styled-components';

export type ButtonVariant = 'solid' | 'outline' | 'light' | 'outlineLight';

interface StyleProps {
  $variant: ButtonVariant;
  $fullWidth: boolean;
}

const variants = (theme: DefaultTheme) => ({
  solid: css`
    background: ${theme.colors.primary};
    color: ${theme.colors.white};
    border-color: ${theme.colors.primary};

    &:hover {
      background: ${theme.colors.primaryLight};
      border-color: ${theme.colors.primaryLight};
    }
  `,
  outline: css`
    background: transparent;
    color: ${theme.colors.primary};
    border-color: ${theme.colors.primary};

    &:hover {
      background: ${theme.colors.primary};
      color: ${theme.colors.white};
    }
  `,
  light: css`
    background: ${theme.colors.white};
    color: ${theme.colors.primary};
    border-color: ${theme.colors.white};

    &:hover {
      background: ${theme.colors.accentLighter};
      border-color: ${theme.colors.accentLighter};
    }
  `,
  outlineLight: css`
    background: transparent;
    color: ${theme.colors.white};
    border-color: rgba(255, 255, 255, 0.5);

    &:hover {
      background: ${theme.colors.white};
      color: ${theme.colors.primary};
      border-color: ${theme.colors.white};
    }
  `,
});

const base = css<StyleProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  padding: 0.95rem 1.5rem;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1;
  white-space: nowrap;
  transition:
    background ${({ theme }) => theme.transitions.base},
    color ${({ theme }) => theme.transitions.base},
    border-color ${({ theme }) => theme.transitions.base};

  svg {
    font-size: 1rem;
    transition: transform ${({ theme }) => theme.transitions.base};
  }

  &:hover svg {
    transform: translate(2px, -2px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  ${({ theme, $variant }) => variants(theme)[$variant]}
`;

export const StyledAnchor = styled.a<StyleProps>`
  ${base}
`;

export const StyledButton = styled.button<StyleProps>`
  ${base}
`;
