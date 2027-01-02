'use client';

import Icon from '@/components/ui/Icon/Icon';
import { useHeaderTone } from '@/hooks/useHeaderTone';
import { buildWhatsAppLink } from '@/utils/whatsapp';
import { FloatingButton } from './styles';

const MESSAGE = 'Olá, Dra. Celina. Gostaria de tirar uma dúvida.';

const FloatingWhatsApp = () => {
  const { atTop } = useHeaderTone();

  return (
    <FloatingButton
      href={buildWhatsAppLink(MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      hidden={atTop}
    >
      <Icon name="whatsapp" size={28} />
    </FloatingButton>
  );
};

export default FloatingWhatsApp;
