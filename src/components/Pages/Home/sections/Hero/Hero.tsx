'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';
import Button from '@/components/ui/Button/Button';
import { Container } from '@/components/ui/Layout/styles';
import { PRACTICE_AREAS } from '@/data/practiceAreas';
import {
  BackgroundLayer,
  BottomGrid,
  ContentStack,
  Description,
  HeroRoot,
  ScrimLayer,
  Title,
  WidgetCard,
  WidgetControls,
  WidgetHeader,
  WidgetLabel,
  WidgetPill,
  WidgetStepButton,
} from './styles';

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentArea = PRACTICE_AREAS[activeIndex];

  const stepArea = (delta: number) =>
    setActiveIndex(
      prev => (prev + delta + PRACTICE_AREAS.length) % PRACTICE_AREAS.length,
    );

  const handleOpenArea = (areaTitle: string) => {
    window.dispatchEvent(
      new CustomEvent('select-practice-area', { detail: areaTitle }),
    );
  };

  return (
    <HeroRoot id="inicio">
      <BackgroundLayer aria-hidden="true">
        <Image
          src="/img/hero-advogada.jpg"
          alt=""
          fill
          priority
          quality={95}
          fetchPriority="high"
          sizes="100vw"
        />
        <ScrimLayer />
      </BackgroundLayer>

      <Container>
        <BottomGrid>
          <ContentStack>
            <Title>Defesa jurídica com ética e precisão.</Title>
            <Description>
              Assessoria personalizada em São Paulo e atendimento online para
              todo o Brasil, com estratégia clara e total transparência.
            </Description>
            <div>
              <Button href="#contato" variant="light" chevron>
                Agendar consulta
              </Button>
            </div>
          </ContentStack>

          <WidgetCard aria-label="Atuação especializada">
            <WidgetHeader>
              <WidgetLabel>Atuação especializada em:</WidgetLabel>
              <WidgetControls>
                <WidgetStepButton
                  type="button"
                  aria-label="Especialidade anterior"
                  onClick={() => stepArea(-1)}
                >
                  <Icon
                    icon="mdi:chevron-left"
                    width={18}
                    height={18}
                    aria-hidden="true"
                  />
                </WidgetStepButton>
                <WidgetStepButton
                  type="button"
                  aria-label="Próxima especialidade"
                  onClick={() => stepArea(1)}
                >
                  <Icon
                    icon="mdi:chevron-right"
                    width={18}
                    height={18}
                    aria-hidden="true"
                  />
                </WidgetStepButton>
              </WidgetControls>
            </WidgetHeader>

            <WidgetPill
              href={`#area-${currentArea.slug}`}
              onClick={() => handleOpenArea(currentArea.title)}
            >
              {currentArea.title}
            </WidgetPill>
          </WidgetCard>
        </BottomGrid>
      </Container>
    </HeroRoot>
  );
};

export default Hero;
