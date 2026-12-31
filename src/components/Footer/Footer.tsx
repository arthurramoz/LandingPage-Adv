import { Icon } from '@iconify/react';
import Button from '@/components/ui/Button/Button';
import { Container } from '@/components/ui/Layout/styles';
import { PRACTICE_AREAS } from '@/data/practiceAreas';
import { NAV_ITEMS, SITE, SOCIAL_LINKS } from '@/data/site';
import {
  BackToTop,
  Bottom,
  BottomInner,
  Brand,
  Column,
  ColumnHeading,
  ContactBox,
  DirectoryGrid,
  FooterLink,
  FooterRoot,
  MetaNote,
  Socials,
  Statement,
  StatementBlock,
  TopRow,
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
      <TopRow>
        <Brand>
          <span translate="no">{SITE.name}</span> | {SITE.segment}
        </Brand>
        <BackToTop href="#inicio">
          <span>Voltar ao topo</span>
          <Icon icon="mdi:arrow-up" width={16} height={16} aria-hidden="true" />
        </BackToTop>
      </TopRow>

      <StatementBlock>
        <Statement>
          Defesa jurídica dedicada para resultados estratégicos e seguros.
        </Statement>
        <Button href="#contato" variant="light" chevron>
          Solicitar consulta
        </Button>
      </StatementBlock>

      <DirectoryGrid>
        <Column>
          <ColumnHeading>Áreas de atuação</ColumnHeading>
          {PRACTICE_AREAS.map(area => (
            <FooterLink key={area.slug} href={`#area-${area.slug}`}>
              {area.title}
            </FooterLink>
          ))}
        </Column>

        <Column as="nav" aria-label="Navegação do rodapé">
          <ColumnHeading>Navegação</ColumnHeading>
          {NAV_ITEMS.map(item => (
            <FooterLink key={item.href} href={item.href}>
              {item.label}
            </FooterLink>
          ))}
        </Column>

        <Column>
          <ColumnHeading>Escritório</ColumnHeading>
          <MetaNote>{SITE.address}</MetaNote>
          <MetaNote>{SITE.hours}</MetaNote>
          <MetaNote>{SITE.oab}</MetaNote>
        </Column>

        <Column>
          <ColumnHeading>Contato</ColumnHeading>
          <ContactBox href={`tel:+${SITE.phoneRaw}`}>{SITE.phone}</ContactBox>
          <ContactBox href={`mailto:${SITE.email}`}>{SITE.email}</ContactBox>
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
                  <Icon
                    icon={social.icon}
                    width={18}
                    height={18}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </Socials>
          )}
        </Column>
      </DirectoryGrid>
    </Container>

    <Bottom>
      <Container>
        <BottomInner>
          <span>
            &copy; {currentYear} <span translate="no">{SITE.name}</span>{' '}
            Advocacia
          </span>
          <span className="num">
            {SITE.oab} — Atendimento presencial em SP e online
          </span>
        </BottomInner>
      </Container>
    </Bottom>
  </FooterRoot>
);

export default Footer;
