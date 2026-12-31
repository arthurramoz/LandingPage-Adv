import Image from 'next/image';
import { Icon } from '@iconify/react';
import Button from '@/components/ui/Button/Button';
import { Container } from '@/components/ui/Layout/styles';
import { PRACTICE_AREAS } from '@/data/practiceAreas';
import {
  Actions,
  Content,
  Description,
  FooterBar,
  FooterNote,
  HeroRoot,
  Inner,
  Media,
  QuickLinks,
  ScrollHint,
  Tagline,
  Text,
  Title,
} from './styles';

const QUICK_LINKS = PRACTICE_AREAS.slice(0, 2);

const Hero = () => (
  <HeroRoot id="inicio">
    <Container>
      <Inner>
        <Content>
          <Text>
            <Title>Defesa jurídica com ética, cuidado e precisão.</Title>
            <Description>
              Assessoria jurídica personalizada, com atendimento humanizado.
              Cada caso é conduzido com estratégia, clareza e total
              transparência, do primeiro contato ao resultado.
            </Description>
            <Actions>
              <Button href="#areas" variant="light">
                Áreas de atuação
              </Button>
              <Button href="#sobre" variant="outlineLight" arrow={false}>
                Conheça a Dra. Solange
              </Button>
            </Actions>
          </Text>

          <Tagline>Orientação séria para assuntos que importam.</Tagline>
        </Content>

        <Media>
          <Image
            src="/img/hero-advogada.jpg"
            alt="Dra. Solange, advogada, em seu escritório"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
          />
        </Media>
      </Inner>

      <FooterBar>
        <QuickLinks>
          {QUICK_LINKS.map(area => (
            <a key={area.slug} href={`#area-${area.slug}`}>
              {area.title}
              <Icon icon="mdi:arrow-right" aria-hidden="true" />
            </a>
          ))}
        </QuickLinks>
        <FooterNote>
          Atendimento presencial em São Paulo e online em todo o Brasil.
        </FooterNote>
        <ScrollHint href="#sobre">
          Role para baixo
          <Icon icon="mdi:chevron-down" aria-hidden="true" />
        </ScrollHint>
      </FooterBar>
    </Container>
  </HeroRoot>
);

export default Hero;
