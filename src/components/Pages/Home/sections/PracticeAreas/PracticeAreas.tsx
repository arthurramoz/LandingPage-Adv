'use client';

import { Container, Section } from '@/components/ui/Layout/styles';
import Reveal from '@/components/ui/Reveal/Reveal';
import SectionHeading from '@/components/ui/SectionHeading/SectionHeading';
import TextLink from '@/components/ui/TextLink/TextLink';
import { PRACTICE_AREAS } from '@/data/practiceAreas';
import { Card, CardBody, CardNumber, CardTitle, Grid, Header } from './styles';

const PracticeAreas = () => {
  const handleSelectArea = (areaTitle: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set('area', areaTitle);
    url.hash = 'contato';
    window.history.replaceState(null, '', url.toString());
    window.dispatchEvent(
      new CustomEvent('select-practice-area', { detail: areaTitle }),
    );
  };

  return (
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
            <Reveal key={area.slug} delay={(index % 3) * 100}>
              <Card id={`area-${area.slug}`}>
                <CardNumber aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </CardNumber>
                <CardTitle>{area.title}</CardTitle>
                <CardBody>{area.description}</CardBody>
                <TextLink
                  href={`?area=${encodeURIComponent(area.title)}#contato`}
                  aria-label={`Consultar caso de ${area.title}`}
                  onClick={() => handleSelectArea(area.title)}
                >
                  Consultar caso
                </TextLink>
              </Card>
            </Reveal>
          ))}
        </Grid>
      </Container>
    </Section>
  );
};

export default PracticeAreas;
