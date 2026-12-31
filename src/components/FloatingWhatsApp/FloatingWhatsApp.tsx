import { Icon } from '@iconify/react';
import { buildWhatsAppLink } from '@/utils/whatsapp';
import { FloatingButton } from './styles';

const MESSAGE = 'Olá Dra. Solange! Gostaria de tirar uma dúvida jurídica.';

const FloatingWhatsApp = () => (
  <FloatingButton
    href={buildWhatsAppLink(MESSAGE)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Falar com a Dra. Solange pelo WhatsApp"
  >
    <Icon icon="mdi:whatsapp" width={24} height={24} aria-hidden="true" />
  </FloatingButton>
);

export default FloatingWhatsApp;
