import styled from 'styled-components';

export const FloatingButton = styled.a`
  position: fixed;
  right: ${({ theme }) => theme.spacing.lg};
  bottom: ${({ theme }) => theme.spacing.lg};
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
  box-shadow: 0 4px 14px rgba(37, 211, 102, 0.4);
  transition:
    background ${({ theme }) => theme.transitions.base},
    transform ${({ theme }) => theme.transitions.base};

  &:hover {
    background: ${({ theme }) => theme.colors.whatsappDark};
    transform: translateY(-2px);
  }
`;
