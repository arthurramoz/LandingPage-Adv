'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@iconify/react';
import Button from '@/components/ui/Button/Button';
import { PRACTICE_AREAS } from '@/data/practiceAreas';
import { NAV_ITEMS, SITE } from '@/data/site';
import { useScrolled } from '@/hooks/useScrolled';
import {
  DropdownAccordion,
  DropdownAreaLink,
  DropdownAreas,
  DropdownHeader,
  DropdownLink,
  DropdownPanel,
  DropdownPhone,
  HeaderActions,
  HeaderBar,
  HeaderInner,
  Logo,
  LogoDivider,
  LogoSegment,
  MenuButton,
  Nav,
  NavLink,
} from './styles';

const DRAWER_ID = 'site-nav-dropdown';
const CENTER_NAV = NAV_ITEMS.slice(1, 5);

const Header = () => {
  const scrolled = useScrolled(16);
  const [menuOpen, setMenuOpen] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (panel) panel.inert = !menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(target)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <HeaderBar $solid={scrolled}>
      <HeaderInner>
        <Logo href="#inicio" aria-label={`${SITE.name}, ir para o início`}>
          <span translate="no">{SITE.name}</span>
          <LogoDivider aria-hidden="true">|</LogoDivider>
          <LogoSegment>{SITE.segment}</LogoSegment>
        </Logo>

        <Nav aria-label="Navegação principal">
          {CENTER_NAV.map(item => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </Nav>

        <HeaderActions>
          <Button href="#contato" variant="glass">
            Agendar consulta
          </Button>

          <MenuButton
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls={DRAWER_ID}
            onClick={() => setMenuOpen(prev => !prev)}
          >
            <Icon
              icon={menuOpen ? 'mdi:close' : 'mdi:equal'}
              width={22}
              height={22}
              aria-hidden="true"
            />
          </MenuButton>
        </HeaderActions>

        <DropdownPanel
          ref={panelRef}
          id={DRAWER_ID}
          role="dialog"
          aria-label="Menu de navegação"
          aria-hidden={!menuOpen}
          $open={menuOpen}
        >
          <DropdownHeader>
            <DropdownAccordion
              type="button"
              aria-expanded={areasOpen}
              onClick={() => setAreasOpen(prev => !prev)}
            >
              <span>Áreas de atuação</span>
              <Icon
                icon={areasOpen ? 'mdi:minus' : 'mdi:plus'}
                width={18}
                height={18}
                aria-hidden="true"
              />
            </DropdownAccordion>

            {areasOpen && (
              <DropdownAreas>
                {PRACTICE_AREAS.map(area => (
                  <DropdownAreaLink
                    key={area.slug}
                    href={`#area-${area.slug}`}
                    onClick={closeMenu}
                  >
                    {area.title}
                  </DropdownAreaLink>
                ))}
              </DropdownAreas>
            )}
          </DropdownHeader>

          {NAV_ITEMS.filter(item => item.href !== '#areas').map(item => (
            <DropdownLink key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </DropdownLink>
          ))}

          <DropdownLink href="#contato" onClick={closeMenu}>
            Contato
          </DropdownLink>

          <DropdownPhone href={`tel:+${SITE.phoneRaw}`} onClick={closeMenu}>
            <Icon
              icon="mdi:phone-outline"
              width={18}
              height={18}
              aria-hidden="true"
            />
            <span>{SITE.phone}</span>
          </DropdownPhone>
        </DropdownPanel>
      </HeaderInner>
    </HeaderBar>
  );
};

export default Header;
