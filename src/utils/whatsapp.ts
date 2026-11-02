import { SITE } from '@/data/site';

export const buildWhatsAppLink = (message: string) =>
  `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_DEFAULT_MESSAGE =
  'Olá Dra. Solange! Gostaria de agendar uma consulta.';
