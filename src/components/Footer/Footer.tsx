import { Icon } from '@iconify/react';
import {
  FooterContainer,
  FooterContent,
  FooterBrand,
  FooterLogo,
  FooterLogoIcon,
  FooterLogoName,
  FooterDescription,
  FooterSocials,
  FooterSocialLink,
  FooterColumn,
  FooterColumnTitle,
  FooterLink,
  FooterBottom,
  FooterBottomContent,
  FooterCopy,
  FooterOab,
} from './styles';

const SOCIALS = [
  { icon: 'mdi:instagram', href: '#', label: 'Instagram' },
  { icon: 'mdi:linkedin', href: '#', label: 'LinkedIn' },
  { icon: 'mdi:facebook', href: '#', label: 'Facebook' },
];

const QUICK_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Áreas de Atuação', href: '#areas' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
];

const CONTACT_LINKS = [
  { label: '(11) 99999-9999', href: 'tel:+5511999999999' },
  { label: 'contato@drasolange.com.br', href: 'mailto:contato@drasolange.com.br' },
  { label: 'Rua Exemplo, 123 — Centro', href: '#contato' },
  { label: 'São Paulo/SP', href: '#contato' },
];

const handleScrollClick = (
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
) => {
  if (href.startsWith('#')) {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <FooterContainer>
      <FooterContent>
        <FooterBrand>
          <FooterLogo>
            <FooterLogoIcon>S</FooterLogoIcon>
            <FooterLogoName>Dra. Solange</FooterLogoName>
          </FooterLogo>
          <FooterDescription>
            Advocacia comprometida com a justiça e com a defesa dos seus
            direitos. Atendimento humanizado e soluções jurídicas
            eficientes.
          </FooterDescription>
          <FooterSocials>
            {SOCIALS.map(social => (
              <FooterSocialLink
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <Icon icon={social.icon} />
              </FooterSocialLink>
            ))}
          </FooterSocials>
        </FooterBrand>

        <FooterColumn>
          <FooterColumnTitle>Links Rápidos</FooterColumnTitle>
          {QUICK_LINKS.map(link => (
            <FooterLink
              key={link.label}
              href={link.href}
              onClick={e => handleScrollClick(e, link.href)}
            >
              {link.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn>
          <FooterColumnTitle>Contato</FooterColumnTitle>
          {CONTACT_LINKS.map(link => (
            <FooterLink
              key={link.label}
              href={link.href}
              onClick={e => handleScrollClick(e, link.href)}
            >
              {link.label}
            </FooterLink>
          ))}
        </FooterColumn>
      </FooterContent>

      <FooterBottom>
        <FooterBottomContent>
          <FooterCopy>
            &copy; {currentYear} Dra. Solange — Todos os direitos
            reservados.
          </FooterCopy>
          <FooterOab>OAB/SP 000.000</FooterOab>
        </FooterBottomContent>
      </FooterBottom>
    </FooterContainer>
  );
};

export default Footer;
