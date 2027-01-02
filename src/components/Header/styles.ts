import styled from 'styled-components';
import { HeaderTone } from '@/hooks/useHeaderTone';

export const HeaderBar = styled.header<{ $tone: HeaderTone; $solid: boolean }>`
  position: fixed;
  inset: 0 0 auto;
  z-index: ${({ theme }) => theme.zIndex.stickyNav};
  padding-top: env(safe-area-inset-top);
  background: ${({ theme, $tone, $solid }) =>
    $solid ? theme.colors[$tone] : 'transparent'};
  color: ${({ theme, $tone }) =>
    $tone === 'ink' ? theme.colors.onInk : theme.colors.text};
  transition:
    background-color ${({ theme }) => theme.transitions.short},
    color ${({ theme }) => theme.transitions.short};
`;

export const HeaderInner = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.lg};
  width: 100%;
  max-width: ${({ theme }) => theme.layout.container};
  height: ${({ theme }) => theme.layout.headerHeight};
  margin-inline: auto;
  padding-inline: ${({ theme }) => theme.layout.gutter};
`;

export const HomeLink = styled.a`
  border-radius: ${({ theme }) => theme.radius.input};

  &:focus-visible {
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xl};

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: none;
  }
`;

export const NavLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  border-radius: ${({ theme }) => theme.radius.input};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  white-space: nowrap;

  &:focus-visible {
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  > a {
    min-height: 48px;
    padding-inline: ${({ theme }) => theme.spacing.lg};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    > a {
      display: none;
    }
  }
`;

export const MenuButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin-right: -11px;
  padding: 0;
  border-radius: ${({ theme }) => theme.radius.pill};

  &:focus-visible {
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: inline-flex;
  }
`;

export const MenuPanel = styled.nav`
  position: absolute;
  inset: 100% 0 auto;
  display: grid;
  padding: ${({ theme }) => theme.spacing.md}
    ${({ theme }) => theme.layout.gutter} ${({ theme }) => theme.spacing.xl};
  background-color: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.onInk};
  box-shadow: ${({ theme }) => theme.shadows.panel};

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: none;
  }
`;

export const MenuLink = styled.a`
  display: flex;
  align-items: center;
  min-height: 60px;
  border-radius: ${({ theme }) => theme.radius.input};
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.xl};
  letter-spacing: -0.015em;

  &:focus-visible {
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;
