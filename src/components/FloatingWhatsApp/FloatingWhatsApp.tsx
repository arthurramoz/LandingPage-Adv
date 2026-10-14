'use client';

import { Icon } from '@iconify/react';
import { FloatingButton, StatusDot } from './styles';

const FloatingWhatsApp = () => {
  return (
    <FloatingButton
      href="https://wa.me/5511999999999?text=Ol%C3%A1%20Dra.%20Solange!%20Gostaria%20de%20tirar%20uma%20d%C3%BAvida%20jur%C3%ADdica."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar agora diretamente com a Dra. Solange pelo WhatsApp"
    >
      <StatusDot aria-hidden="true" />
      <Icon icon="mdi:whatsapp" aria-hidden="true" />
      <span>Fale com a Advogada</span>
    </FloatingButton>
  );
};

export default FloatingWhatsApp;
