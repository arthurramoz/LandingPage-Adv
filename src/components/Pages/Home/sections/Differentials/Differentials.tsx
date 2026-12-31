import { Container, Section } from '@/components/ui/Layout/styles';
import Reveal from '@/components/ui/Reveal/Reveal';
import SectionHeading from '@/components/ui/SectionHeading/SectionHeading';
import { DIFFERENTIALS } from '@/data/content';
import {
  Item,
  ItemBody,
  ItemContent,
  ItemNumber,
  ItemRow,
  ItemTitle,
  List,
  Wrapper,
} from './styles';

const Differentials = () => (
  <Section id="diferenciais" $tone="dark">
    <Container>
      <Wrapper>
        <SectionHeading
          tone="light"
          eyebrow="Diferenciais"
          title="Valores que fazem a diferença em cada caso."
          description="Serviço jurídico de excelência, guiado por princípios claros em cada decisão."
        />

        <List>
          {DIFFERENTIALS.map((item, index) => (
            <Item key={item.title}>
              <Reveal delay={index * 80}>
                <ItemRow>
                  <ItemNumber aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </ItemNumber>
                  <ItemContent>
                    <ItemTitle>{item.title}</ItemTitle>
                    <ItemBody>{item.description}</ItemBody>
                  </ItemContent>
                </ItemRow>
              </Reveal>
            </Item>
          ))}
        </List>
      </Wrapper>
    </Container>
  </Section>
);

export default Differentials;
