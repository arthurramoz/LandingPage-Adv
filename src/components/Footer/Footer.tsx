import { Container } from '@/components/ui/Layout/styles';
import { getSite } from '@/services/content.service';
import {
  Column,
  Columns,
  FooterLink,
  FooterRoot,
  Legal,
  Line,
  Name,
} from './styles';

interface FooterProps {
  currentYear: number;
}

const Footer = ({ currentYear }: FooterProps) => {
  const site = getSite();

  return (
    <FooterRoot data-tone="ink">
      <Line aria-hidden="true" />
      <Container>
        <Name>{site.brand}</Name>
        <Columns>
          <Column>
            <FooterLink href={`tel:+${site.phoneRaw}`}>{site.phone}</FooterLink>
            <FooterLink href={`mailto:${site.email}`}>{site.email}</FooterLink>
          </Column>
          <Column>
            <p>{site.address}</p>
            <p>{site.hours}</p>
          </Column>
          <Column as="nav" aria-label="Navegação do rodapé">
            {site.navigation.map(({ label, href }) => (
              <FooterLink key={href} href={href}>
                {label}
              </FooterLink>
            ))}
          </Column>
        </Columns>
        <Legal>
          <p>
            {site.lawyer}, {site.oab}
          </p>
          <p>
            &copy; {currentYear} {site.name}
          </p>
        </Legal>
      </Container>
    </FooterRoot>
  );
};

export default Footer;
