import { Icon } from '@iconify/react';
import { Container } from '@/components/ui/Layout/styles';
import { NAV_ITEMS, SITE, SOCIAL_LINKS, CONTACT_INFO } from '@/data/site';
import {
  Bottom,
  BottomInner,
  Brand,
  Column,
  ColumnTitle,
  Description,
  FooterLink,
  FooterRoot,
  Grid,
  Socials,
} from './styles';

interface FooterProps {
  currentYear: number;
}

const ACTIVE_SOCIALS = SOCIAL_LINKS.filter(
  social => social.href && social.href !== '#',
);

const Footer = ({ currentYear }: FooterProps) => (
  <FooterRoot>
    <Container>
      <Grid>
        <div>
          <Brand translate="no">{SITE.name}</Brand>
          <Description>
            Advocacia comprometida com a justiça e com a defesa dos seus
            direitos. Atendimento humanizado e soluções jurídicas eficientes.
          </Description>
          {ACTIVE_SOCIALS.length > 0 && (
            <Socials>
              {ACTIVE_SOCIALS.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                >
                  <Icon icon={social.icon} aria-hidden="true" />
                </a>
              ))}
            </Socials>
          )}
        </div>

        <Column as="nav" aria-label="Navegação do rodapé">
          <ColumnTitle>Navegação</ColumnTitle>
          {NAV_ITEMS.map(item => (
            <FooterLink key={item.href} href={item.href}>
              {item.label}
            </FooterLink>
          ))}
        </Column>

        <Column>
          <ColumnTitle>Contato</ColumnTitle>
          {CONTACT_INFO.map(info =>
            info.href ? (
              <FooterLink key={info.label} href={info.href}>
                {info.value}
              </FooterLink>
            ) : (
              <span key={info.label}>{info.value}</span>
            ),
          )}
        </Column>
      </Grid>
    </Container>

    <Bottom>
      <Container>
        <BottomInner>
          <span>
            &copy; {currentYear} <span translate="no">{SITE.name}</span>. Todos
            os direitos reservados.
          </span>
          <span>{SITE.oab}</span>
        </BottomInner>
      </Container>
    </Bottom>
  </FooterRoot>
);

export default Footer;
