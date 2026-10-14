import Image from 'next/image';
import { Icon } from '@iconify/react';
import { Button, ButtonOutline } from '@/components/Shared/styles';
import {
  HeroSection,
  HeroOverlay,
  HeroPattern,
  HeroContent,
  HeroTextArea,
  HeroTag,
  HeroTitle,
  HeroHighlight,
  HeroDescription,
  HeroActions,
  HeroImageArea,
  HeroImageWrapper,
  HeroDecoration,
  HeroScrollIndicator,
} from './styles';

const Hero = () => {
  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <HeroSection id="inicio">
      <HeroOverlay />
      <HeroPattern />

      <HeroContent>
        <HeroTextArea>
          <HeroTag>
            <Icon icon="mdi:scale-balance" aria-hidden="true" />
            Advocacia de Excelência
          </HeroTag>

          <HeroTitle>
            Sua causa merece <HeroHighlight>dedicação</HeroHighlight> e{' '}
            <HeroHighlight>excelência</HeroHighlight>
          </HeroTitle>

          <HeroDescription>
            Assessoria jurídica personalizada com atendimento humanizado.
            Defendemos seus direitos com compromisso, ética e a experiência que
            o seu caso exige.
          </HeroDescription>

          <HeroActions>
            <Button
              as="a"
              href="#contato"
              onClick={(e: React.MouseEvent) => {
                e.preventDefault();
                handleScroll('#contato');
              }}
            >
              <Icon icon="mdi:whatsapp" aria-hidden="true" />
              Fale Conosco
            </Button>
            <ButtonOutline
              as="a"
              href="#areas"
              onClick={(e: React.MouseEvent) => {
                e.preventDefault();
                handleScroll('#areas');
              }}
              style={{
                color: 'rgba(255,255,255,0.9)',
                borderColor: 'rgba(255,255,255,0.3)',
              }}
            >
              Conheça nossas áreas
            </ButtonOutline>
          </HeroActions>
        </HeroTextArea>

        <HeroImageArea>
          <div style={{ position: 'relative' }}>
            <HeroImageWrapper>
              <Image
                src="/img/hero-advogada.jpg"
                alt="Dra. Solange - Advogada e Assessora Jurídica"
                width={380}
                height={460}
                priority
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  display: 'block',
                }}
              />
            </HeroImageWrapper>
            <HeroDecoration />
          </div>
        </HeroImageArea>
      </HeroContent>

      <HeroScrollIndicator
        type="button"
        onClick={() => handleScroll('#sobre')}
        aria-label="Rolar para a seção Sobre"
      >
        <span>Scroll</span>
        <Icon icon="mdi:chevron-down" aria-hidden="true" />
      </HeroScrollIndicator>
    </HeroSection>
  );
};

export default Hero;
