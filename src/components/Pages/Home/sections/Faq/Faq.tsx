import Accordion from '@/components/ui/Accordion/Accordion';
import Button from '@/components/ui/Button/Button';
import { Container, Section } from '@/components/ui/Layout/styles';
import { FAQ_ITEMS } from '@/data/content';
import { buildWhatsAppLink } from '@/utils/whatsapp';
import { Aside, Lead, Title, Wrapper } from './styles';

const QUESTION_MESSAGE = 'Olá Dra. Solange! Tenho uma dúvida sobre meu caso.';

const Faq = () => (
  <Section id="duvidas" $tone="paper" $gap="md">
    <Container>
      <Wrapper>
        <Aside>
          <Title>Dúvidas frequentes</Title>
          <Lead>
            Respostas objetivas sobre a primeira consulta, documentos, sigilo e
            atendimento online.
          </Lead>
          <div>
            <Button
              href={buildWhatsAppLink(QUESTION_MESSAGE)}
              variant="soft"
              chevron
              target="_blank"
              rel="noopener noreferrer"
            >
              Tirar dúvida no WhatsApp
            </Button>
          </div>
        </Aside>

        <Accordion items={FAQ_ITEMS} />
      </Wrapper>
    </Container>
  </Section>
);

export default Faq;
