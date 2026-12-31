'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Layout/styles';
import { DIFFERENTIALS } from '@/data/content';
import {
  BackgroundMedia,
  BottomRow,
  Caption,
  Heading,
  Inner,
  PillarButton,
  PillarIndex,
  PillarList,
  Scrim,
  ShowcaseRoot,
} from './styles';

const Differentials = () => {
  const [active, setActive] = useState(0);
  const current = DIFFERENTIALS[active];

  return (
    <ShowcaseRoot id="diferenciais">
      <BackgroundMedia aria-hidden="true">
        <Image
          src="/img/about-advogada.jpg"
          alt=""
          fill
          quality={90}
          sizes="100vw"
        />
        <Scrim />
      </BackgroundMedia>

      <Container>
        <Inner>
          <Heading>A interseção entre ética e estratégia jurídica</Heading>

          <BottomRow>
            <PillarList role="tablist" aria-label="Diferenciais de atuação">
              {DIFFERENTIALS.map((item, index) => {
                const isActive = index === active;
                return (
                  <PillarButton
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    $active={isActive}
                    onClick={() => setActive(index)}
                  >
                    <PillarIndex $active={isActive} aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </PillarIndex>
                    <span>{item.title}</span>
                  </PillarButton>
                );
              })}
            </PillarList>

            <Caption role="tabpanel" aria-live="polite">
              {current.description}
            </Caption>
          </BottomRow>
        </Inner>
      </Container>
    </ShowcaseRoot>
  );
};

export default Differentials;
