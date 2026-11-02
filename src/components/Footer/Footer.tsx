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

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <FooterRoot>
      <Container>
        <Grid>
          <div>
            <Brand>{SITE.name}</Brand>
            <Description>
              Advocacia comprometida com a justiça e com a defesa dos seus
              direitos. Atendimento humanizado e soluções jurídicas eficientes.
            </Description>
            <Socials>
              {SOCIAL_LINKS.map(social => (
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
          </div>

          <Column>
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
              &copy; {year} {SITE.name}. Todos os direitos reservados.
            </span>
            <span>{SITE.oab}</span>
          </BottomInner>
        </Container>
      </Bottom>
    </FooterRoot>
  );
};

export default Footer;
