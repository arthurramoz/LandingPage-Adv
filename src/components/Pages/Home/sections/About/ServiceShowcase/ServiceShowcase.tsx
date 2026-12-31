'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';
import {
  CheckList,
  ControlsBar,
  Counter,
  FeatureIcon,
  FeatureRow,
  FeatureRows,
  MediaBox,
  NavButtons,
  NextButton,
  PrevButton,
  ShowcaseGrid,
  SlideBody,
  SlideLead,
  SlideTitle,
} from './styles';

interface ShowcaseSlide {
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  zoom?: boolean;
  mode: 'detailed' | 'checklist';
  items: { icon: string; title: string; detail?: string }[];
}

const SLIDES: ShowcaseSlide[] = [
  {
    title: 'Atendimento digital e presencial',
    lead: 'Comunicação direta e segura com a Dra. Solange, de onde você estiver, sem perder o acolhimento humano.',
    image: '/img/about-advogada.jpg',
    imageAlt: 'Dra. Solange analisando documentos jurídicos em seu escritório',
    imagePosition: '58% 12%',
    zoom: true,
    mode: 'detailed',
    items: [
      {
        icon: 'mdi:earth',
        title: 'Acesso em todo o Brasil',
        detail:
          'Consultas por vídeo ou presenciais em São Paulo com a mesma precisão estratégica.',
      },
      {
        icon: 'mdi:shield-lock-outline',
        title: 'Sigilo e conformidade LGPD',
        detail:
          'Documentos, relatos e dados pessoais protegidos por sigilo profissional rigoroso.',
      },
      {
        icon: 'mdi:file-document-check-outline',
        title: 'Envio digital de documentos',
        detail:
          'Análise prática de contratos, comprovantes e notificações desde o primeiro contato.',
      },
    ],
  },
  {
    title: 'Acompanhamento claro em cada fase',
    lead: 'Transparência total sobre prazos, caminhos jurídicos possíveis e decisões ao longo de todo o processo.',
    image: '/img/hero-advogada.jpg',
    imageAlt: 'Dra. Solange em seu escritório de advocacia',
    imagePosition: '50% 18%',
    mode: 'checklist',
    items: [
      {
        icon: 'mdi:check',
        title: 'Avaliação estratégica na primeira consulta',
      },
      {
        icon: 'mdi:check',
        title: 'Honorários definidos de forma transparente e por escrito',
      },
      {
        icon: 'mdi:check',
        title: 'Atualizações constantes do andamento processual',
      },
      { icon: 'mdi:check', title: 'Linguagem acessível e sem juridiquês' },
      {
        icon: 'mdi:check',
        title: 'Canal direto para tirar dúvidas com agilidade',
      },
    ],
  },
];

const ServiceShowcase = () => {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];
  const total = SLIDES.length;

  const step = (delta: number) =>
    setIndex(prev => (prev + delta + total) % total);

  return (
    <ShowcaseGrid>
      <MediaBox $zoom={Boolean(slide.zoom)}>
        <Image
          src={slide.image}
          alt={slide.imageAlt}
          fill
          sizes="(max-width: 60rem) 100vw, 48vw"
          style={{ objectPosition: slide.imagePosition }}
        />
      </MediaBox>

      <SlideBody>
        <div>
          <SlideTitle>{slide.title}</SlideTitle>
          <SlideLead>{slide.lead}</SlideLead>

          {slide.mode === 'detailed' ? (
            <FeatureRows>
              {slide.items.map(item => (
                <FeatureRow key={item.title}>
                  <FeatureIcon aria-hidden="true">
                    <Icon icon={item.icon} width={20} height={20} />
                  </FeatureIcon>
                  <div>
                    <strong>{item.title}</strong>
                    {item.detail && <p>{item.detail}</p>}
                  </div>
                </FeatureRow>
              ))}
            </FeatureRows>
          ) : (
            <CheckList>
              {slide.items.map(item => (
                <li key={item.title}>
                  <Icon
                    icon={item.icon}
                    width={18}
                    height={18}
                    aria-hidden="true"
                  />
                  <span>{item.title}</span>
                </li>
              ))}
            </CheckList>
          )}
        </div>

        <ControlsBar>
          <Counter>
            {String(index + 1).padStart(2, '0')} /{' '}
            {String(total).padStart(2, '0')}
          </Counter>

          <NavButtons>
            <PrevButton
              type="button"
              aria-label="Slide anterior"
              onClick={() => step(-1)}
            >
              <Icon
                icon="mdi:arrow-left"
                width={18}
                height={18}
                aria-hidden="true"
              />
            </PrevButton>
            <NextButton
              type="button"
              aria-label="Próximo slide"
              onClick={() => step(1)}
            >
              <Icon
                icon="mdi:arrow-right"
                width={18}
                height={18}
                aria-hidden="true"
              />
            </NextButton>
          </NavButtons>
        </ControlsBar>
      </SlideBody>
    </ShowcaseGrid>
  );
};

export default ServiceShowcase;
