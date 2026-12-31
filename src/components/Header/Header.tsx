'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import Button from '@/components/ui/Button/Button';
import { NAV_ITEMS, SITE } from '@/data/site';
import { useBodyLock } from '@/hooks/useBodyLock';
import { useScrolled } from '@/hooks/useScrolled';
import {
  CloseButton,
  Drawer,
  DrawerLink,
  DrawerNav,
  HeaderBar,
  HeaderInner,
  Logo,
  LogoSegment,
  MenuButton,
  Nav,
  NavLink,
} from './styles';

const DRAWER_ID = 'mobile-menu-drawer';
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const Header = () => {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useBodyLock(menuOpen);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (drawer) {
      drawer.inert = !menuOpen;
    }

    if (menuOpen) {
      wasOpenRef.current = true;
      closeButtonRef.current?.focus();
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuButtonRef.current?.focus();
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        return;
      }

      if (e.key !== 'Tab' || !drawerRef.current) return;

      const focusables = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <HeaderBar $solid={scrolled}>
        <HeaderInner>
          <Logo href="#inicio" aria-label={`${SITE.name}, ir para o início`}>
            <span translate="no">{SITE.name}</span>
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
            ref={menuButtonRef}
            type="button"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            aria-controls={DRAWER_ID}
            onClick={() => setMenuOpen(true)}
          >
            <Icon icon="mdi:menu" aria-hidden="true" />
          </MenuButton>
        </HeaderInner>
      </HeaderBar>

      <Drawer
        ref={drawerRef}
        id={DRAWER_ID}
        role="dialog"
        aria-modal="true"
        aria-label="Menu móvel"
        aria-hidden={!menuOpen}
        $open={menuOpen}
      >
        <CloseButton
          ref={closeButtonRef}
          type="button"
          aria-label="Fechar menu"
          onClick={closeMenu}
        >
          <Icon icon="mdi:close" aria-hidden="true" />
        </CloseButton>

        <DrawerNav aria-label="Navegação móvel">
          {NAV_ITEMS.map(item => (
            <DrawerLink key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </DrawerLink>
          ))}
        </DrawerNav>

        <Button href="#contato" variant="light" onClick={closeMenu}>
          Agendar consulta
        </Button>
      </Drawer>
    </>
  );
};

export default Header;
