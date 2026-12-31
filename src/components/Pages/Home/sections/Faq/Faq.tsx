import Accordion from '@/components/ui/Accordion/Accordion';
import Button from '@/components/ui/Button/Button';
import { Container, Section } from '@/components/ui/Layout/styles';
import SectionHeading from '@/components/ui/SectionHeading/SectionHeading';
import { FAQ_ITEMS } from '@/data/content';
import { buildWhatsAppLink } from '@/utils/whatsapp';
import { Aside, Wrapper } from './styles';

const QUESTION_MESSAGE = 'Olá Dra. Solange! Tenho uma dúvida sobre meu caso.';

const Faq = () => (
  <Section id="duvidas" $tone="surface">
    <Container>
      <Wrapper>
        <Aside>
          <SectionHeading
            eyebrow="Dúvidas frequentes"
            title="Respostas para as perguntas mais comuns."
            description="Ainda tem dúvidas? Fale diretamente com a Dra. Solange."
          />
          <div>
            <Button
              href={buildWhatsAppLink(QUESTION_MESSAGE)}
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
