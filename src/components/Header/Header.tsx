'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import Button from '@/components/ui/Button/Button';
import { NAV_ITEMS, SITE } from '@/data/site';
import { useBodyLock } from '@/hooks/useBodyLock';
import { useScrolled } from '@/hooks/useScrolled';
import {
  CloseButton,
  Drawer,
  DrawerLink,
  HeaderBar,
  HeaderInner,
  Logo,
  LogoSegment,
  MenuButton,
  Nav,
  NavLink,
} from './styles';

const Header = () => {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);

  useBodyLock(menuOpen);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <HeaderBar $solid={scrolled}>
        <HeaderInner>
          <Logo href="#inicio" aria-label={`${SITE.name}, ir para o início`}>
            {SITE.name}
            <LogoSegment>{SITE.segment}</LogoSegment>
          </Logo>

          <Nav aria-label="Navegação principal">
            {NAV_ITEMS.map(item => (
              <NavLink key={item.href} href={item.href}>
                {item.label}
              </NavLink>
            ))}
          </Nav>

          <Button href="#contato" variant="light">
            Agendar consulta
          </Button>

          <MenuButton
            type="button"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Icon icon="mdi:menu" aria-hidden="true" />
          </MenuButton>
        </HeaderInner>
      </HeaderBar>

      <Drawer $open={menuOpen} aria-hidden={!menuOpen} aria-label="Menu móvel">
        <CloseButton type="button" aria-label="Fechar menu" onClick={closeMenu}>
          <Icon icon="mdi:close" aria-hidden="true" />
        </CloseButton>

        {NAV_ITEMS.map(item => (
          <DrawerLink key={item.href} href={item.href} onClick={closeMenu}>
            {item.label}
          </DrawerLink>
        ))}

        <Button href="#contato" variant="light" onClick={closeMenu}>
          Agendar consulta
        </Button>
      </Drawer>
    </>
  );
};

export default Header;
