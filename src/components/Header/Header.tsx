'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import Button from '@/components/ui/Button/Button';
import Icon from '@/components/ui/Icon/Icon';
import Logo from '@/components/ui/Logo/Logo';
import { useDismiss } from '@/hooks/useDismiss';
import { useHeaderTone } from '@/hooks/useHeaderTone';
import { getSite } from '@/services/content.service';
import {
  Actions,
  HeaderBar,
  HeaderInner,
  HomeLink,
  MenuButton,
  MenuLink,
  MenuPanel,
  Nav,
  NavLink,
} from './styles';

const MENU_ID = 'menu-principal';

const Header = () => {
  const { name, navigation } = getSite();
  const { tone, atTop } = useHeaderTone();
  const [menuOpen, setMenuOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const menuContainers = useMemo(() => [buttonRef, panelRef], []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const dismissMenu = useCallback(() => {
    setMenuOpen(false);
    buttonRef.current?.focus();
  }, []);

  useDismiss(menuOpen, menuContainers, dismissMenu);

  return (
    <HeaderBar $tone={tone} $solid={!atTop || menuOpen}>
      <HeaderInner>
        <HomeLink href="#inicio" aria-label={`${name}, ir para o início`}>
          <Logo />
        </HomeLink>

        <Nav aria-label="Navegação principal">
          {navigation.map(({ label, href }) => (
            <NavLink key={href} href={href}>
              {label}
            </NavLink>
          ))}
        </Nav>

        <Actions>
          <Button href="#contato" tone={tone === 'ink' ? 'light' : 'dark'}>
            Agendar conversa
          </Button>
          <MenuButton
            ref={buttonRef}
            type="button"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls={MENU_ID}
            onClick={() => setMenuOpen(previous => !previous)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={26} />
          </MenuButton>
        </Actions>

        <MenuPanel
          ref={panelRef}
          id={MENU_ID}
          aria-label="Menu"
          hidden={!menuOpen}
        >
          {navigation.map(({ label, href }) => (
            <MenuLink key={href} href={href} onClick={closeMenu}>
              {label}
            </MenuLink>
          ))}
          <MenuLink href="#contato" onClick={closeMenu}>
            Agendar conversa
          </MenuLink>
        </MenuPanel>
      </HeaderInner>
    </HeaderBar>
  );
};

export default Header;
