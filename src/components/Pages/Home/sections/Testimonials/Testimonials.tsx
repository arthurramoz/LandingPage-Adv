'use client';

import { useEffect, useState } from 'react';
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

  useEffect(() => {
    if (total === 0) return;

    const params = new URLSearchParams(window.location.search);
    const param = params.get('depoimento');
    if (param === null) return;

    const parsed = Number(param) - 1;
    if (Number.isInteger(parsed) && parsed >= 0 && parsed < total) {
      setCurrent(parsed);
    }
  }, [total]);

  if (total === 0) return null;

  const testimonial = TESTIMONIALS[current];

  const go = (step: number) => {
    const next = (current + step + total) % total;
    setCurrent(next);

    const url = new URL(window.location.href);
    url.searchParams.set('depoimento', String(next + 1));
    window.history.replaceState(null, '', url.toString());
  };

  return (
    <Section id="depoimentos">
      <Container>
        <Wrapper>
          <SectionHeading
            eyebrow="Depoimentos"
            title="A confiança dos clientes é o maior reconhecimento."
          />

          <figure aria-live="polite" aria-atomic="true">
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
