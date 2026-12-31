'use client';

import { Icon } from '@iconify/react';
import Button from '@/components/ui/Button/Button';
import { Container, Section } from '@/components/ui/Layout/styles';
import { PRACTICE_AREAS } from '@/data/practiceAreas';
import {
  Card,
  CardBody,
  CardLink,
  CardTitle,
  Grid,
  HeaderRow,
  QuoteBand,
  QuoteMark,
  QuoteText,
  Subtitle,
  Title,
} from './styles';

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
    <Section id="areas" $tone="paper" $gap="md">
      <Container>
        <HeaderRow>
          <div>
            <Title>Áreas de atuação</Title>
            <Subtitle>
              Soluções jurídicas focadas para pessoas e famílias em seis
              especialidades.
            </Subtitle>
          </div>

          <Button href="#contato" variant="soft" chevron>
            Agendar consulta
          </Button>
        </HeaderRow>

        <Grid>
          {PRACTICE_AREAS.map(area => (
            <Card key={area.slug} id={`area-${area.slug}`}>
              <div>
                <CardTitle>{area.title}</CardTitle>
                <CardBody>{area.description}</CardBody>
              </div>
              <CardLink
                href={`?area=${encodeURIComponent(area.title)}#contato`}
                aria-label={`Consultar caso de ${area.title}`}
                onClick={() => handleSelectArea(area.title)}
              >
                <span>Consultar caso</span>
                <Icon
                  icon="mdi:arrow-top-right"
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
              </CardLink>
            </Card>
          ))}
        </Grid>

        <QuoteBand>
          <QuoteMark aria-hidden="true">“</QuoteMark>
          <QuoteText>
            Proteja o que é seu: nossa atuação combina estratégia jurídica
            precisa, escuta ativa e defesa dedicada em todo o Brasil.
          </QuoteText>
        </QuoteBand>
      </Container>
    </Section>
  );
};

export default PracticeAreas;
