'use client';

import { useState } from 'react';
import { Icon } from '@iconify/react';
import { Container, Section } from '@/components/ui/Layout/styles';
import { ABOUT_HIGHLIGHTS, STATS } from '@/data/content';
import ServiceShowcase from './ServiceShowcase/ServiceShowcase';
import {
  BioColumn,
  FeatureHeader,
  FeatureList,
  FeaturesBox,
  OverviewGrid,
  StatItem,
  StatLabel,
  StatsGrid,
  StatValue,
  Title,
} from './styles';

const OFFICE_FEATURES = [
  ...ABOUT_HIGHLIGHTS,
  'Atendimento presencial em São Paulo e consultoria 100% online em todo o Brasil.',
  'Honorários claros, combinados por escrito antes do início de qualquer etapa.',
  'Sigilo profissional integral e tratamento de dados conforme a LGPD.',
];

const About = () => {
  const [featuresOpen, setFeaturesOpen] = useState(true);

  return (
    <Section id="sobre" $tone="paper" $gap="md">
      <Container>
        <OverviewGrid>
          <div>
            <Title>Um escritório jurídico moderno e próximo</Title>
            <StatsGrid aria-label="Indicadores de atuação">
              {STATS.map(stat => (
                <StatItem key={stat.label}>
                  <StatValue>{stat.value}</StatValue>
                  <StatLabel>{stat.label}</StatLabel>
                </StatItem>
              ))}
            </StatsGrid>
          </div>

          <BioColumn>
            <p>
              Com mais de 15 anos de atuação, a Dra. Solange construiu uma
              trajetória marcada pela dedicação aos seus clientes e pela busca
              por resultados justos, com ética, técnica e transparência.
            </p>
            <p>
              Cada cliente recebe atendimento personalizado, com escuta ativa e
              soluções jurídicas sob medida, unindo experiência sólida a um
              acompanhamento ágil e acessível em todo o país.
            </p>

            <FeaturesBox>
              <FeatureHeader
                type="button"
                aria-expanded={featuresOpen}
                onClick={() => setFeaturesOpen(prev => !prev)}
              >
                <span>Estrutura do atendimento:</span>
                <Icon
                  icon={featuresOpen ? 'mdi:minus' : 'mdi:plus'}
                  width={18}
                  height={18}
                  aria-hidden="true"
                />
              </FeatureHeader>

              {featuresOpen && (
                <FeatureList>
                  {OFFICE_FEATURES.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </FeatureList>
              )}
            </FeaturesBox>
          </BioColumn>
        </OverviewGrid>

        <ServiceShowcase />
      </Container>
    </Section>
  );
};

export default About;
