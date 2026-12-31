import styled, { css } from 'styled-components';

export const FieldRoot = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const Label = styled.label`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  letter-spacing: 0.04em;
  color: ${({ theme }) => theme.colors.text};
`;

const control = css`
  width: 100%;
  padding: 0.7rem 0.25rem;
  border: none;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.sm};
  background-color: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.regular};
  transition:
    border-color ${({ theme }) => theme.transitions.base},
    box-shadow ${({ theme }) => theme.transitions.base};

  &::placeholder {
    color: ${({ theme }) => theme.colors.placeholder};
  }

  &:focus-visible {
    outline: none;
    border-bottom-color: ${({ theme }) => theme.colors.primary};
    box-shadow:
      ${({ theme }) => theme.shadows.focusInset},
      ${({ theme }) => theme.shadows.focusRing};
  }

  &[aria-invalid='true'] {
    border-bottom-color: ${({ theme }) => theme.colors.error};
  }

  &[aria-invalid='true']:focus-visible {
    border-bottom-color: ${({ theme }) => theme.colors.error};
    box-shadow:
      ${({ theme }) => theme.shadows.focusError},
      ${({ theme }) => theme.shadows.focusRing};
  }
`;

export const Input = styled.input`
  ${control}
`;

export const Select = styled.select`
  ${control}

  option {
    background-color: ${({ theme }) => theme.colors.white};
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const Textarea = styled.textarea`
  ${control}
  resize: vertical;
  min-height: 5rem;
`;

export const ErrorMessage = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  min-height: 1.25rem;
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.error};
`;
