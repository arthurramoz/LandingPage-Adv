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
  `,
  outline: css`
    background: transparent;
    color: ${theme.colors.primary};
    border-color: ${theme.colors.primary};
  `,
  light: css`
    background: ${theme.colors.white};
    color: ${theme.colors.primary};
    border-color: ${theme.colors.white};
  `,
  outlineLight: css`
    background: transparent;
    color: ${theme.colors.white};
    border-color: rgba(255, 255, 255, 0.55);
  `,
});

const base = css<StyleProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  min-height: 2.75rem;
  padding: 0.9rem 1.5rem;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1.2;
  text-align: center;

  svg {
    flex-shrink: 0;
    font-size: 1rem;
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
