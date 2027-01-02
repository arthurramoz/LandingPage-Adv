import { useEffect, useState } from 'react';

export type HeaderTone = 'ink' | 'paper' | 'paper2';

const HEADER_LINE = 42;
const TOP_TOLERANCE = 16;

const readToneAtHeader = (): HeaderTone => {
  const section = Array.from(
    document.querySelectorAll<HTMLElement>('[data-tone]'),
  ).find(element => {
    const { top, bottom } = element.getBoundingClientRect();
    return top <= HEADER_LINE && bottom > HEADER_LINE;
  });

  return (section?.dataset.tone as HeaderTone | undefined) ?? 'paper';
};

export const useHeaderTone = () => {
  const [tone, setTone] = useState<HeaderTone>('ink');
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const update = () => {
      setTone(readToneAtHeader());
      setAtTop(window.scrollY <= TOP_TOLERANCE);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return { tone, atTop };
};
