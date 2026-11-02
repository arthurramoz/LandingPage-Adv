'use client';

import { useState } from 'react';
import { Icon } from '@iconify/react';
import { Container, Section } from '@/components/ui/Layout/styles';
import SectionHeading from '@/components/ui/SectionHeading/SectionHeading';
import { TESTIMONIALS } from '@/data/content';
import {
  Author,
  Controls,
  ControlButton,
  Counter,
  Footer,
  Quote,
  Wrapper,
} from './styles';

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const total = TESTIMONIALS.length;
  const testimonial = TESTIMONIALS[current];

  const go = (step: number) =>
    setCurrent(prev => (prev + step + total) % total);

  return (
    <Section id="depoimentos">
      <Container>
        <Wrapper>
          <SectionHeading
            eyebrow="Depoimentos"
            title="A confiança dos clientes é o nosso maior reconhecimento."
          />

          <figure aria-live="polite">
            <Quote>{testimonial.text}</Quote>
            <Author>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.role}</span>
            </Author>
          </figure>
        </Wrapper>

        <Footer>
          <Counter>
            {String(current + 1).padStart(2, '0')} /{' '}
            {String(total).padStart(2, '0')}
          </Counter>
          <Controls>
            <ControlButton
              type="button"
              aria-label="Depoimento anterior"
              onClick={() => go(-1)}
            >
              <Icon icon="mdi:arrow-left" aria-hidden="true" />
            </ControlButton>
            <ControlButton
              type="button"
              aria-label="Próximo depoimento"
              onClick={() => go(1)}
            >
              <Icon icon="mdi:arrow-right" aria-hidden="true" />
            </ControlButton>
          </Controls>
        </Footer>
      </Container>
    </Section>
  );
};

export default Testimonials;
