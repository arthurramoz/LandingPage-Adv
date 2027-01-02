import { getSite } from '@/services/content.service';

export const buildWhatsAppLink = (message: string) =>
  `https://wa.me/${getSite().phoneRaw}?text=${encodeURIComponent(message)}`;
