'use client';

import { useState, useEffect, useCallback } from 'react';
import { Icon } from '@iconify/react';
import {
  HeaderContainer,
  HeaderContent,
  Logo,
  LogoIcon,
  LogoText,
  LogoName,
  LogoSubtext,
  Nav,
  NavLink,
  CtaButton,
  MobileMenuButton,
  MobileNav,
  MobileNavOverlay,
  MobileNavClose,
  MobileNavLink,
  MobileCtaButton,
} from './styles';

const NAV_ITEMS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Áreas de Atuação', href: '#areas' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        closeMobile();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, closeMobile]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      closeMobile();
    },
    [closeMobile],
  );

  return (
    <>
      <HeaderContainer $scrolled={scrolled}>
        <HeaderContent>
          <Logo
            href="#inicio"
            $scrolled={scrolled}
            onClick={e => handleNavClick(e, '#inicio')}
            aria-label="Dra. Solange Advocacia - Ir para o início"
          >
            <LogoIcon>S</LogoIcon>
            <LogoText>
              <LogoName $scrolled={scrolled}>Dra. Solange</LogoName>
              <LogoSubtext $scrolled={scrolled}>Advocacia</LogoSubtext>
            </LogoText>
          </Logo>

          <Nav aria-label="Navegação Principal">
            {NAV_ITEMS.map(item => (
              <NavLink
                key={item.href}
                href={item.href}
                $scrolled={scrolled}
                onClick={e => handleNavClick(e, item.href)}
              >
                {item.label}
              </NavLink>
            ))}
          </Nav>

          <CtaButton
            href="#contato"
            $scrolled={scrolled}
            onClick={e => handleNavClick(e, '#contato')}
          >
            Agende sua Consulta
          </CtaButton>

          <MobileMenuButton
            $scrolled={scrolled}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu de navegação"
            aria-expanded={mobileOpen}
          >
            <Icon icon="mdi:menu" aria-hidden="true" />
          </MobileMenuButton>
        </HeaderContent>
      </HeaderContainer>

      <MobileNavOverlay $open={mobileOpen} onClick={closeMobile} aria-hidden={!mobileOpen} />
      <MobileNav $open={mobileOpen} aria-label="Menu móvel">
        <MobileNavClose
          type="button"
          onClick={closeMobile}
          aria-label="Fechar menu de navegação"
        >
          <Icon icon="mdi:close" aria-hidden="true" />
        </MobileNavClose>

        {NAV_ITEMS.map(item => (
          <MobileNavLink
            key={item.href}
            href={item.href}
            onClick={e => handleNavClick(e, item.href)}
          >
            {item.label}
          </MobileNavLink>
        ))}

        <MobileCtaButton
          href="#contato"
          onClick={e => handleNavClick(e, '#contato')}
        >
          Agende sua Consulta
        </MobileCtaButton>
      </MobileNav>
    </>
  );
};

export default Header;
