'use client';

import { useRef } from 'react';
import { useThread } from '@/components/Thread/useThread';
import Button from '@/components/ui/Button/Button';
import { Container } from '@/components/ui/Layout/styles';
import { getSite, getSteps } from '@/services/content.service';
import {
  Aside,
  Backdrop,
  Bridge,
  BridgeText,
  Canvas,
  Hero,
  HeroContent,
  Knot,
  Sheet,
  SheetContent,
  Stage,
  Step,
  StepList,
  Track,
} from './styles';

const Opening = () => {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sheet = useRef<HTMLElement>(null);
  const track = useRef<HTMLSpanElement>(null);
  const site = getSite();

  useThread({ stage, canvas, sheet, track });

  return (
    <Stage ref={stage}>
      <Backdrop aria-hidden="true">
        <Canvas ref={canvas} />
      </Backdrop>

      <Hero id="inicio" data-tone="ink">
        <Container>
          <HeroContent>
            <h1>
              Vamos pôr seu <br />
              caso em ordem.
            </h1>
            <Aside>
              <p>
                Advocacia para pessoas e famílias, em São Paulo e online. Com a{' '}
                {site.lawyer}, {site.oab}.
              </p>
              <Button href="#contato" tone="light">
                Agendar conversa
              </Button>
            </Aside>
          </HeroContent>
        </Container>
      </Hero>

      <Bridge data-tone="ink">
        <Container>
          <BridgeText>
            <span>Todo caso chega com muitas pontas soltas. </span>
            <span>O primeiro trabalho é organizar os fatos.</span>
          </BridgeText>
        </Container>
      </Bridge>

      <Sheet ref={sheet} id="como-funciona">
        <Container>
          <SheetContent>
            <h2>Um passo de cada vez.</h2>
            <StepList>
              <Track ref={track} aria-hidden="true" />
              {getSteps().map(step => (
                <Step key={step.title}>
                  <Knot aria-hidden="true" />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </Step>
              ))}
            </StepList>
          </SheetContent>
        </Container>
      </Sheet>
    </Stage>
  );
};

export default Opening;
