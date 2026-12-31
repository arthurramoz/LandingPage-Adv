import styled, { css, DefaultTheme } from 'styled-components';

export type ButtonVariant =
  | 'solid'
  | 'outline'
  | 'light'
  | 'soft'
  | 'glass'
  | 'outlineLight';

interface StyleProps {
  $variant: ButtonVariant;
  $fullWidth: boolean;
  $hasChevron: boolean;
}

const variants = (theme: DefaultTheme) => ({
  solid: css`
    background: ${theme.colors.primary};
    color: ${theme.colors.plate};
    border-color: ${theme.colors.primary};
  `,
  outline: css`
    background: ${theme.colors.plate};
    color: ${theme.colors.primary};
    border-color: ${theme.colors.ruleStrong};
  `,
  light: css`
    background: ${theme.colors.plate};
    color: ${theme.colors.primary};
    border-color: ${theme.colors.plate};
  `,
  soft: css`
    background: ${theme.colors.accentSoft};
    color: ${theme.colors.primary};
    border-color: ${theme.colors.accentSoft};
  `,
  glass: css`
    background: ${theme.colors.glass};
    color: ${theme.colors.plate};
    border-color: ${theme.colors.glassBorder};
    backdrop-filter: blur(12px);
  `,
  outlineLight: css`
    background: transparent;
    color: ${theme.colors.plate};
    border-color: ${theme.colors.ruleOnInk};
  `,
});

const base = css<StyleProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  min-height: 48px;
  padding: 0
    ${({ theme, $hasChevron }) =>
      $hasChevron ? theme.spacing.xs : theme.spacing.lg}
    0 ${({ theme }) => theme.spacing.lg};
  border: ${({ theme }) => theme.rules.hair} solid transparent;
  border-radius: ${({ theme }) => theme.radius.pill};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  line-height: 1;
  white-space: nowrap;
  text-align: center;
  transition: transform ${({ theme }) => theme.transitions.micro};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  &:active:not(:disabled) {
    transform: translateY(1px);
  }

  &:disabled,
  &[aria-disabled='true'] {
    opacity: 0.55;
    cursor: not-allowed;
    transform: none;
  }

  ${({ theme, $variant }) => variants(theme)[$variant]}
`;

export const StyledAnchor = styled.a<StyleProps>`
  ${base}
`;

export const StyledButton = styled.button<StyleProps>`
  ${base}
`;

export const ChevronBadge = styled.span<{ $variant: ButtonVariant }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme, $variant }) =>
    $variant === 'solid' ? theme.colors.plate : theme.colors.primary};
  color: ${({ theme, $variant }) =>
    $variant === 'solid' ? theme.colors.primary : theme.colors.plate};
`;
