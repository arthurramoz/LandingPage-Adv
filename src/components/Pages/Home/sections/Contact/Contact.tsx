import { Container, Section } from '@/components/ui/Layout/styles';
import SectionHeading from '@/components/ui/SectionHeading/SectionHeading';
import { CONTACT_INFO } from '@/data/site';
import ContactForm from './ContactForm/ContactForm';
import { InfoItem, InfoLabel, InfoList, Intro, Wrapper } from './styles';

const Contact = () => (
  <Section id="contato">
    <Container>
      <Wrapper>
        <Intro>
          <SectionHeading
            eyebrow="Contato"
            title="Agende sua consulta e conte a sua história."
            description="Estamos prontos para ouvir o seu caso com a dedicação e o sigilo que você merece. Atendimento presencial em São Paulo ou 100% online."
          />

          <InfoList>
            {CONTACT_INFO.map(info => (
              <InfoItem key={info.label}>
                <InfoLabel>{info.label}</InfoLabel>
                {info.href ? (
                  <a href={info.href}>{info.value}</a>
                ) : (
                  <span>{info.value}</span>
                )}
              </InfoItem>
            ))}
          </InfoList>
        </Intro>

        <ContactForm />
      </Wrapper>
    </Container>
  </Section>
);

export default Contact;
