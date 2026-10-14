import styled, { css } from 'styled-components';
import { Container } from '@/components/Shared/styles';

interface HeaderContainerProps {
  $scrolled: boolean;
}

export const HeaderContainer = styled.header<HeaderContainerProps>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: background ${({ theme }) => theme.transitions.base},
    box-shadow ${({ theme }) => theme.transitions.base};

  ${({ $scrolled, theme }) =>
    $scrolled
      ? css`
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: ${theme.shadows.md};
        `
      : css`
          background: transparent;
        `}
`;

export const HeaderContent = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: 64px;
  }
`;

interface ScrolledProps {
  $scrolled: boolean;
}

export const Logo = styled.a<ScrolledProps>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  cursor: pointer;
  text-decoration: none;
  transition: opacity ${({ theme }) => theme.transitions.base};

  &:hover {
    opacity: 0.85;
  }
`;

export const LogoIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.accent},
    ${({ theme }) => theme.colors.accentDark}
  );
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ theme }) => theme.colors.white};
`;

export const LogoText = styled.div`
  display: flex;
  flex-direction: column;
`;

export const LogoName = styled.span<ScrolledProps>`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  color: ${({ $scrolled, theme }) =>
    $scrolled ? theme.colors.primary : theme.colors.white};
  line-height: 1.1;
  transition: color ${({ theme }) => theme.transitions.base};
`;

export const LogoSubtext = styled.span<ScrolledProps>`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ $scrolled, theme }) =>
    $scrolled ? theme.colors.accent : theme.colors.accentLight};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  letter-spacing: 1.5px;
  text-transform: uppercase;
  transition: color ${({ theme }) => theme.transitions.base};
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: none;
  }
`;

export const NavLink = styled.a<ScrolledProps>`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ $scrolled, theme }) =>
    $scrolled ? theme.colors.text : theme.colors.white};
  text-decoration: none;
  position: relative;
  padding: ${({ theme }) => theme.spacing.xs} 0;
  transition: color ${({ theme }) => theme.transitions.base};
  letter-spacing: 0.3px;

  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background: ${({ theme }) => theme.colors.accent};
    transition: width ${({ theme }) => theme.transitions.base};
    border-radius: ${({ theme }) => theme.radius.full};
  }

  &:hover {
    color: ${({ $scrolled, theme }) =>
      $scrolled ? theme.colors.accent : theme.colors.accentLight};

    &::after {
      width: 100%;
    }
  }
`;

export const CtaButton = styled.a<ScrolledProps>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: 0.625rem 1.5rem;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  border-radius: ${({ theme }) => theme.radius.md};
  border: 2px solid ${({ theme }) => theme.colors.accent};
  cursor: pointer;
  transition: background ${({ theme }) => theme.transitions.base},
    color ${({ theme }) => theme.transitions.base},
    transform ${({ theme }) => theme.transitions.base},
    box-shadow ${({ theme }) => theme.transitions.base};
  text-decoration: none;
  white-space: nowrap;
  background: ${({ $scrolled, theme }) =>
    $scrolled ? theme.colors.accent : 'transparent'};
  color: ${({ $scrolled, theme }) =>
    $scrolled ? theme.colors.white : theme.colors.accentLight};

  &:hover {
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.white};
    transform: translateY(-1px);
    box-shadow: ${({ theme }) => theme.shadows.gold};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: none;
  }
`;

// ─── Mobile Menu ─────────────────────────────────────────────

export const MobileMenuButton = styled.button<ScrolledProps>`
  display: none;
  background: transparent;
  border: none;
  padding: ${({ theme }) => theme.spacing.sm};
  color: ${({ $scrolled, theme }) =>
    $scrolled ? theme.colors.primary : theme.colors.white};
  font-size: 1.5rem;
  transition: color ${({ theme }) => theme.transitions.base};

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;

interface MobileNavProps {
  $open: boolean;
}

export const MobileNav = styled.div<MobileNavProps>`
  display: none;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0;
    right: 0;
    width: 300px;
    height: 100vh;
    background: ${({ theme }) => theme.colors.primary};
    padding: ${({ theme }) => theme.spacing['3xl']}
      ${({ theme }) => theme.spacing.xl};
    gap: ${({ theme }) => theme.spacing.lg};
    z-index: 1001;
    transform: translateX(${({ $open }) => ($open ? '0' : '100%')});
    transition: transform ${({ theme }) => theme.transitions.slow};
    box-shadow: ${({ $open, theme }) => ($open ? theme.shadows.xl : 'none')};
  }
`;

export const MobileNavOverlay = styled.div<MobileNavProps>`
  display: none;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1000;
    opacity: ${({ $open }) => ($open ? 1 : 0)};
    pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
    transition: opacity ${({ theme }) => theme.transitions.base};
  }
`;

export const MobileNavClose = styled.button`
  align-self: flex-end;
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.colors.white};
  font-size: 1.5rem;
  padding: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

export const MobileNavLink = styled.a`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.white};
  text-decoration: none;
  padding: ${({ theme }) => theme.spacing.md} 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition: color ${({ theme }) => theme.transitions.base};

  &:hover {
    color: ${({ theme }) => theme.colors.accentLight};
  }
`;

export const MobileCtaButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: 0.875rem 2rem;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: ${({ theme }) => theme.fontSizes.base};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.white};
  text-decoration: none;
  margin-top: ${({ theme }) => theme.spacing.lg};
  transition: background ${({ theme }) => theme.transitions.base};

  &:hover {
    background: ${({ theme }) => theme.colors.accentDark};
  }
`;
