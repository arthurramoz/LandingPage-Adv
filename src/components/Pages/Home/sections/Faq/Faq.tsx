import Disclosure from '@/components/ui/Disclosure/Disclosure';
import {
  Container,
  Intro,
  Lead,
  Section,
  Split,
} from '@/components/ui/Layout/styles';
import { getFaq } from '@/services/content.service';
import { Answer } from './styles';

const Faq = () => (
  <Section id="duvidas">
    <Container>
      <Split>
        <Intro>
          <h2>Antes da primeira conversa</h2>
          <Lead>O que as pessoas costumam perguntar.</Lead>
        </Intro>
        <Disclosure
          items={getFaq().map(({ question, answer }, index) => ({
            id: `duvida-${index + 1}`,
            title: question,
            content: <Answer>{answer}</Answer>,
          }))}
        />
      </Split>
    </Container>
  </Section>
);

export default Faq;
