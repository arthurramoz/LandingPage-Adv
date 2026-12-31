import styled from 'styled-components';

export const RevealWrapper = styled.div<{ $visible: boolean; $delay: number }>`
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateY(${({ $visible }) => ($visible ? '0' : '24px')});
  transition:
    opacity ${({ theme }) => theme.transitions.smooth},
    transform ${({ theme }) => theme.transitions.smooth};
  transition-delay: ${({ $delay }) => $delay}ms;
  height: 100%;

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
    transition: none;
  }
`;
