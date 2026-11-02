'use client';

import { ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';
import { RevealWrapper } from './styles';

interface RevealProps {
  children: ReactNode;
  delay?: number;
}

const Reveal = ({ children, delay = 0 }: RevealProps) => {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <RevealWrapper ref={ref} $visible={inView} $delay={delay}>
      {children}
    </RevealWrapper>
  );
};

export default Reveal;
