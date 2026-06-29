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
          >
            <LogoIcon>S</LogoIcon>
            <LogoText>
              <LogoName $scrolled={scrolled}>Dra. Solange</LogoName>
              <LogoSubtext $scrolled={scrolled}>Advocacia</LogoSubtext>
            </LogoText>
          </Logo>

          <Nav>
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
            aria-label="Abrir menu"
          >
            <Icon icon="mdi:menu" />
          </MobileMenuButton>
        </HeaderContent>
      </HeaderContainer>

      <MobileNavOverlay $open={mobileOpen} onClick={closeMobile} />
      <MobileNav $open={mobileOpen}>
        <MobileNavClose
          type="button"
          onClick={closeMobile}
          aria-label="Fechar menu"
        >
          <Icon icon="mdi:close" />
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
