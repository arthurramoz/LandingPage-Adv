import styled from 'styled-components';

export const FloatingButton = styled.a`
  position: fixed;
  right: calc(${({ theme }) => theme.spacing.lg} + env(safe-area-inset-right));
  bottom: calc(
    ${({ theme }) => theme.spacing.lg} + env(safe-area-inset-bottom)
  );
  z-index: ${({ theme }) => theme.zIndex.sticky};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.whatsapp};
  color: ${({ theme }) => theme.colors.plate};
  box-shadow: ${({ theme }) => theme.shadows.floating};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  &:active {
    transform: translateY(1px);
  }
`;
