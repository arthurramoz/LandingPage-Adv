import styled from 'styled-components';

export const HeaderBar = styled.header<{ $solid: boolean }>`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: ${({ theme }) => theme.zIndex.header};
  padding-top: env(safe-area-inset-top);
  background: ${({ theme, $solid }) =>
    $solid ? theme.colors.primary : 'transparent'};
  border-bottom: 1px solid ${({ theme }) => theme.colors.onDarkLine};
  transition: background ${({ theme }) => theme.transitions.slow};
`;

export const HeaderInner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.xl};
  height: ${({ theme }) => theme.layout.headerHeight};
  width: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding-left: max(
    ${({ theme }) => theme.spacing['2xl']},
    env(safe-area-inset-left)
  );
  padding-right: max(
    ${({ theme }) => theme.spacing['2xl']},
    env(safe-area-inset-right)
  );

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding-left: max(
      ${({ theme }) => theme.spacing.lg},
      env(safe-area-inset-left)
    );
    padding-right: max(
      ${({ theme }) => theme.spacing.lg},
      env(safe-area-inset-right)
    );
  }

  > a:last-of-type {
    @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
      display: none;
    }
  }
`;

export const Logo = styled.a`
  display: inline-flex;
  align-items: baseline;
  gap: 0.6rem;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.colors.white};
`;

export const LogoSegment = styled.span`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.75rem;
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accentLight};
`;

export const Nav = styled.nav`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: none;
  }
`;

export const NavLink = styled.a`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.sm};
`;

export const MenuButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  min-width: 2.75rem;
  min-height: 2.75rem;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 1.75rem;
  line-height: 0;
  color: ${({ theme }) => theme.colors.white};

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: inline-flex;
  }
`;

export const Drawer = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  z-index: ${({ theme }) => theme.zIndex.drawer};
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.xl};
  overflow-y: auto;
  overscroll-behavior: contain;
  padding-top: calc(
    ${({ theme }) => theme.spacing['3xl']} + env(safe-area-inset-top)
  );
  padding-bottom: calc(
    ${({ theme }) => theme.spacing['2xl']} + env(safe-area-inset-bottom)
  );
  padding-left: max(
    ${({ theme }) => theme.spacing['2xl']},
    env(safe-area-inset-left)
  );
  padding-right: max(
    ${({ theme }) => theme.spacing['2xl']},
    env(safe-area-inset-right)
  );
  background: ${({ theme }) => theme.colors.primary};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  transition:
    opacity ${({ theme }) => theme.transitions.base},
    visibility ${({ theme }) => theme.transitions.base};
`;

export const DrawerNav = styled.nav`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.lg};
`;

export const CloseButton = styled.button`
  position: absolute;
  top: calc(${({ theme }) => theme.spacing.lg} + env(safe-area-inset-top));
  right: calc(${({ theme }) => theme.spacing.lg} + env(safe-area-inset-right));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2.75rem;
  min-height: 2.75rem;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 1.75rem;
  line-height: 0;
  color: ${({ theme }) => theme.colors.white};
`;

export const DrawerLink = styled.a`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes['3xl']};
  font-weight: ${({ theme }) => theme.fontWeights.light};
  color: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.sm};
`;
