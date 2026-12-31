import styled from 'styled-components';

export const HeaderBar = styled.header<{ $solid: boolean }>`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: ${({ theme }) => theme.zIndex.stickyNav};
  padding-top: env(safe-area-inset-top);
  background: ${({ theme, $solid }) =>
    $solid ? theme.colors.headerBg : 'transparent'};
  backdrop-filter: ${({ $solid }) => ($solid ? 'blur(14px)' : 'none')};
  border-bottom: ${({ theme, $solid }) =>
    $solid
      ? `${theme.rules.hair} solid ${theme.colors.ruleOnInk}`
      : `${theme.rules.hair} solid transparent`};
  transition: background-color ${({ theme }) => theme.transitions.short};
`;

export const HeaderInner = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.lg};
  height: ${({ theme }) => theme.layout.headerHeight};
  width: 100%;
  max-width: ${({ theme }) => theme.layout.container};
  margin-inline: auto;
  padding-left: max(
    ${({ theme }) => theme.layout.gutter},
    env(safe-area-inset-left)
  );
  padding-right: max(
    ${({ theme }) => theme.layout.gutter},
    env(safe-area-inset-right)
  );
`;

export const Logo = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  letter-spacing: -0.015em;
  color: ${({ theme }) => theme.colors.plate};
  white-space: nowrap;
  border-radius: ${({ theme }) => theme.radius.input};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

export const LogoDivider = styled.span`
  color: ${({ theme }) => theme.colors.accentOnInk};
  font-weight: ${({ theme }) => theme.fontWeights.regular};
`;

export const LogoSegment = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.regular};
  color: ${({ theme }) => theme.colors.onInk};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    display: none;
  }
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: none;
  }
`;

export const NavLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 ${({ theme }) => theme.spacing.md};
  border: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.glassBorder};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(12px);
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.plate};
  white-space: nowrap;

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  &:active {
    transform: translateY(1px);
  }
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  > a {
    min-height: 44px;
    padding: 0 ${({ theme }) => theme.spacing.lg};

    @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
      display: none;
    }
  }
`;

export const MenuButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.glassBorder};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: ${({ theme }) => theme.colors.glass};
  backdrop-filter: blur(12px);
  color: ${({ theme }) => theme.colors.plate};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  &:active {
    transform: translateY(1px);
  }
`;

export const DropdownPanel = styled.div<{ $open: boolean }>`
  position: absolute;
  top: calc(100% + ${({ theme }) => theme.spacing.xs});
  right: max(${({ theme }) => theme.layout.gutter}, env(safe-area-inset-right));
  width: min(320px, calc(100vw - 2rem));
  max-height: calc(100dvh - 6.5rem);
  overflow-y: auto;
  overscroll-behavior: contain;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing['2xs']};
  padding: ${({ theme }) => theme.spacing.lg};
  border: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.glassBorder};
  border-radius: ${({ theme }) => theme.radius.card};
  background: ${({ theme }) => theme.colors.glassDark};
  backdrop-filter: blur(20px);
  box-shadow: ${({ theme }) => theme.shadows.dropdown};
  color: ${({ theme }) => theme.colors.plate};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  transform: translateY(${({ $open }) => ($open ? '0' : '-8px')});
  transition:
    opacity ${({ theme }) => theme.transitions.short},
    transform ${({ theme }) => theme.transitions.short},
    visibility ${({ theme }) => theme.transitions.short};
`;

export const DropdownHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  padding-bottom: ${({ theme }) => theme.spacing.sm};
  border-bottom: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.ruleOnInk};
`;

export const DropdownAccordion = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 40px;
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.plate};
  border-radius: ${({ theme }) => theme.radius.input};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

export const DropdownAreas = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing['2xs']};
  padding-left: ${({ theme }) => theme.spacing.sm};
`;

export const DropdownAreaLink = styled.a`
  padding-block: ${({ theme }) => theme.spacing['2xs']};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.onInkMuted};
  border-radius: ${({ theme }) => theme.radius.input};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

export const DropdownLink = styled.a`
  display: flex;
  align-items: center;
  min-height: 40px;
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.plate};
  border-radius: ${({ theme }) => theme.radius.input};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;

export const DropdownPhone = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  margin-top: ${({ theme }) => theme.spacing.sm};
  padding-top: ${({ theme }) => theme.spacing.md};
  border-top: ${({ theme }) => theme.rules.hair} solid
    ${({ theme }) => theme.colors.ruleOnInk};
  font-size: ${({ theme }) => theme.fontSizes.sm};
  font-weight: ${({ theme }) => theme.fontWeights.medium};
  color: ${({ theme }) => theme.colors.accentOnInk};
  border-radius: ${({ theme }) => theme.radius.input};

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }
`;
