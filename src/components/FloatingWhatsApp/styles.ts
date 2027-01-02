import styled from 'styled-components';

export const FloatingButton = styled.a`
  position: fixed;
  right: calc(${({ theme }) => theme.spacing.md} + env(safe-area-inset-right));
  bottom: calc(
    ${({ theme }) => theme.spacing.md} + env(safe-area-inset-bottom)
  );
  z-index: ${({ theme }) => theme.zIndex.sticky};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.thread};
  color: ${({ theme }) => theme.colors.plate};
  box-shadow: ${({ theme }) => theme.shadows.floating};

  &:focus-visible {
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: none;
  }
`;
