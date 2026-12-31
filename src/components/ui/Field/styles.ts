import styled, { css } from 'styled-components';

export const FieldRoot = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing['2xs']};
  min-width: 0;
`;

export const Label = styled.label`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.primary};
`;

const control = css`
  width: 100%;
  min-height: 54px;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.ruleStrong};
  border-radius: ${({ theme }) => theme.radius.input};
  background-color: ${({ theme }) => theme.colors.paper};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.regular};
  line-height: 1.45;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  &:focus-visible {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.plate};
    box-shadow: ${({ theme }) => theme.shadows.focusInset};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  &[aria-invalid='true'] {
    border-color: ${({ theme }) => theme.colors.error};
  }

  &[aria-invalid='true']:focus-visible {
    border-color: ${({ theme }) => theme.colors.error};
    box-shadow: ${({ theme }) => theme.shadows.focusError};
  }
`;

export const Input = styled.input`
  ${control}
`;

export const Select = styled.select`
  ${control}

  option {
    background-color: ${({ theme }) => theme.colors.plate};
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const Textarea = styled.textarea`
  ${control}
  resize: vertical;
  min-height: 6.5rem;
`;

export const ErrorMessage = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing['2xs']};
  min-height: 1lh;
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.error};
`;
