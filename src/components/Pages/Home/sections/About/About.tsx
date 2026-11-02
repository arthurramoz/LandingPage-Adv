import Image from 'next/image';
import { Icon } from '@iconify/react';
import Button from '@/components/ui/Button/Button';
import { Container, Section } from '@/components/ui/Layout/styles';
import Reveal from '@/components/ui/Reveal/Reveal';
import SectionHeading from '@/components/ui/SectionHeading/SectionHeading';
import { ABOUT_HIGHLIGHTS, STATS } from '@/data/content';
import {
  Body,
  Grid,
  Highlights,
  ImageBlock,
  ImageFrame,
  StatItem,
  StatLabel,
  StatsGrid,
  StatsRow,
  StatsTitle,
  StatValue,
  TextColumn,
} from './styles';

const About = () => (
  <Section id="sobre">
    <Container>
      <Grid>
        <Reveal>
          <ImageBlock>
            <ImageFrame>
              <Image
                src="/img/about-advogada.jpg"
                alt="Dra. Solange analisando documentos em seu escritório"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </ImageFrame>
          </ImageBlock>
        </Reveal>

        <Reveal delay={120}>
          <TextColumn>
            <SectionHeading
              eyebrow="Sobre"
              title="Compromisso com a justiça e com você."
            />
            <Body>
              <p>
                Com mais de 15 anos de atuação, a Dra. Solange construiu uma
                trajetória marcada pela dedicação aos seus clientes e pela busca
                incansável por resultados justos. Atua com ética, transparência
                e o comprometimento que cada caso exige.
              </p>
              <p>
                Acreditamos que cada cliente merece atendimento personalizado,
                com escuta ativa e soluções jurídicas sob medida, combinando
                experiência sólida com uma abordagem moderna e humanizada do
                Direito.
              </p>
            </Body>
            <div>
              <Button href="#contato">Agendar consulta</Button>
            </div>
            <Highlights>
              {ABOUT_HIGHLIGHTS.map(item => (
                <li key={item}>
                  <Icon icon="mdi:check-circle-outline" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </Highlights>
          </TextColumn>
        </Reveal>
      </Grid>

      <StatsRow>
        <StatsTitle>Em números</StatsTitle>
        <StatsGrid>
          {STATS.map(stat => (
            <StatItem key={stat.label}>
              <StatValue>{stat.value}</StatValue>
              <StatLabel>{stat.label}</StatLabel>
            </StatItem>
          ))}
        </StatsGrid>
      </StatsRow>
    </Container>
  </Section>
);

export default About;
