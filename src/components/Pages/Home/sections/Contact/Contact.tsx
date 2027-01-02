import {
  Container,
  Intro,
  Lead,
  Section,
  Split,
} from '@/components/ui/Layout/styles';
import { getSite } from '@/services/content.service';
import ContactForm from './ContactForm/ContactForm';
import { InfoList } from './styles';

interface ContactProps {
  chosenArea: string;
}

const Contact = ({ chosenArea }: ContactProps) => {
  const site = getSite();

  return (
    <Section id="contato" $tone="paper2" data-tone="paper2">
      <Container>
        <Split>
          <Intro>
            <h2>Conte o que aconteceu</h2>
            <Lead>
              Escreva do seu jeito. A mensagem abre no WhatsApp e você confere
              tudo antes de enviar.
            </Lead>
            <InfoList>
              <a href={`tel:+${site.phoneRaw}`}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <p>{site.address}</p>
            </InfoList>
          </Intro>
          <ContactForm chosenArea={chosenArea} />
        </Split>
      </Container>
    </Section>
  );
};

export default Contact;
