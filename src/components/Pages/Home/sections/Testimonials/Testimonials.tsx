'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { Container, Section } from '@/components/ui/Layout/styles';
import { TESTIMONIALS } from '@/data/content';
import {
  AuthorMeta,
  AvatarInitials,
  Card,
  CardFooter,
  CardText,
  ControlsBar,
  Counter,
  Grid,
  HeaderRow,
  NavButtons,
  NextButton,
  PrevButton,
  RatingBadge,
  RatingScore,
  Stars,
  Title,
} from './styles';

const STAR_KEYS = ['s1', 's2', 's3', 's4', 's5'];

const getInitials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0])
    .join('')
    .toUpperCase();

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

  const go = (step: number) => {
    const next = (current + step + total) % total;
    setCurrent(next);

    const url = new URL(window.location.href);
    url.searchParams.set('depoimento', String(next + 1));
    window.history.replaceState(null, '', url.toString());
  };

  const ordered = TESTIMONIALS.map(
    (_, offset) => TESTIMONIALS[(current + offset) % total],
  );

  return (
    <Section id="depoimentos" $tone="paper2" $gap="md">
      <Container>
        <HeaderRow>
          <Title>A confiança de quem já foi atendido</Title>

          <RatingBadge>
            <RatingScore>98%</RatingScore>
            <div>
              <Stars aria-label="Avaliação máxima de satisfação">
                {STAR_KEYS.map(key => (
                  <Icon
                    key={key}
                    icon="mdi:star"
                    width={16}
                    height={16}
                    aria-hidden="true"
                  />
                ))}
              </Stars>
              <span>Clientes satisfeitos</span>
            </div>
          </RatingBadge>
        </HeaderRow>

        <Grid aria-live="polite" aria-atomic="true">
          {ordered.map((item, idx) => (
            <Card key={item.name} $featured={idx === 0}>
              <div>
                <Stars aria-hidden="true">
                  {STAR_KEYS.map(key => (
                    <Icon key={key} icon="mdi:star" width={16} height={16} />
                  ))}
                </Stars>
                <CardText>{item.text}</CardText>
              </div>

              <CardFooter>
                <AvatarInitials aria-hidden="true">
                  {getInitials(item.name)}
                </AvatarInitials>
                <AuthorMeta>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </AuthorMeta>
              </CardFooter>
            </Card>
          ))}
        </Grid>

        <ControlsBar>
          <Counter>
            {String(current + 1).padStart(2, '0')} /{' '}
            {String(total).padStart(2, '0')}
          </Counter>

          <NavButtons>
            <PrevButton
              type="button"
              aria-label="Depoimento anterior"
              onClick={() => go(-1)}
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
              aria-label="Próximo depoimento"
              onClick={() => go(1)}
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
      </Container>
    </Section>
  );
};

export default Testimonials;
