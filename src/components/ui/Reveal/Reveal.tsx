import { ReactNode } from 'react';
import { RevealWrapper } from './styles';

interface RevealProps {
  children: ReactNode;
}

const Reveal = ({ children }: RevealProps) => (
  <RevealWrapper>{children}</RevealWrapper>
);

export default Reveal;
