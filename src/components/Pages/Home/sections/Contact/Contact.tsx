import { Container, Section } from '@/components/ui/Layout/styles';
import { CONTACT_INFO } from '@/data/site';
import ContactForm from './ContactForm/ContactForm';
import {
  InfoItem,
  InfoLabel,
  InfoList,
  InfoValue,
  Intro,
  Lead,
  Title,
  Wrapper,
} from './styles';

const Contact = () => (
  <Section id="contato" $tone="paper2" $gap="md">
    <Container>
      <Wrapper>
        <Intro>
          <div>
            <Title>Agende em São Paulo ou online</Title>
            <Lead>
              Seu caso é ouvido com a dedicação e o sigilo que você merece.
              Atendimento presencial em São Paulo ou 100% online.
            </Lead>
          </div>

          <InfoList>
            {CONTACT_INFO.map(info => (
              <InfoItem key={info.label}>
                <InfoLabel>{info.label}</InfoLabel>
                <InfoValue>
                  {info.href ? (
                    <a href={info.href}>{info.value}</a>
                  ) : (
                    <span>{info.value}</span>
                  )}
                </InfoValue>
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
