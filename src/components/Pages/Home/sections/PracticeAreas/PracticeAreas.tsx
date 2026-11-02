import { Container, Section } from '@/components/ui/Layout/styles';
import Reveal from '@/components/ui/Reveal/Reveal';
import SectionHeading from '@/components/ui/SectionHeading/SectionHeading';
import TextLink from '@/components/ui/TextLink/TextLink';
import { PRACTICE_AREAS } from '@/data/practiceAreas';
import { Card, CardBody, CardNumber, CardTitle, Grid, Header } from './styles';

const PracticeAreas = () => (
  <Section id="areas" $tone="surface">
    <Container>
      <Header>
        <SectionHeading
          eyebrow="Áreas de atuação"
          title="Atendimento especializado, foco na solução do seu problema."
        />
      </Header>

      <Grid>
        {PRACTICE_AREAS.map((area, index) => (
          <Reveal key={area.title} delay={(index % 3) * 100}>
            <Card>
              <CardNumber>{String(index + 1).padStart(2, '0')}</CardNumber>
              <CardTitle>{area.title}</CardTitle>
              <CardBody>{area.description}</CardBody>
              <TextLink href="#contato">Consultar caso</TextLink>
            </Card>
          </Reveal>
        ))}
      </Grid>
    </Container>
  </Section>
);

export default PracticeAreas;
