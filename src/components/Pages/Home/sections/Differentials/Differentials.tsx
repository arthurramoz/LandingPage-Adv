import { Container, Section } from '@/components/ui/Layout/styles';
import Reveal from '@/components/ui/Reveal/Reveal';
import SectionHeading from '@/components/ui/SectionHeading/SectionHeading';
import { DIFFERENTIALS } from '@/data/content';
import { Item, ItemBody, ItemNumber, ItemTitle, List, Wrapper } from './styles';

const Differentials = () => (
  <Section id="diferenciais" $tone="dark">
    <Container>
      <Wrapper>
        <SectionHeading
          tone="light"
          eyebrow="Diferenciais"
          title="Valores que fazem a diferença em cada caso."
          description="Nosso compromisso é oferecer um serviço jurídico de excelência, com princípios que orientam cada decisão."
        />

        <List>
          {DIFFERENTIALS.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <Item>
                <ItemNumber>{String(index + 1).padStart(2, '0')}</ItemNumber>
                <div>
                  <ItemTitle>{item.title}</ItemTitle>
                  <ItemBody>{item.description}</ItemBody>
                </div>
              </Item>
            </Reveal>
          ))}
        </List>
      </Wrapper>
    </Container>
  </Section>
);

export default Differentials;
