import styled from 'styled-components';

export const FloatingButton = styled.a`
  position: fixed;
  right: calc(${({ theme }) => theme.spacing.lg} + env(safe-area-inset-right));
  bottom: calc(
    ${({ theme }) => theme.spacing.lg} + env(safe-area-inset-bottom)
  );
  z-index: ${({ theme }) => theme.zIndex.floating};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: ${({ theme }) => theme.radius.full};
  background: ${({ theme }) => theme.colors.whatsapp};
  color: ${({ theme }) => theme.colors.white};
  font-size: 1.75rem;
  box-shadow: ${({ theme }) => theme.shadows.floating};
`;
