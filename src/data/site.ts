import { ContactInfo, NavItem, SocialLink } from '@/types/content';

export const SITE = {
  name: 'Dra. Solange',
  shortName: 'Solange',
  segment: 'Advocacia',
  oab: 'OAB/SP\u00A0000.000',
  city: 'São Paulo/SP',
  phone: '(11)\u00A094100\u00A06962',
  phoneRaw: '5511941006962',
  email: 'arthurmoreiraramosdev@gmail.com',
  address: 'Rua Exemplo, 123, Centro, São Paulo/SP',
  hours: 'Segunda a Sexta, das 9h às 18h',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Áreas de atuação', href: '#areas' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Instagram', icon: 'mdi:instagram', href: '#' },
  { label: 'LinkedIn', icon: 'mdi:linkedin', href: '#' },
  { label: 'Facebook', icon: 'mdi:facebook', href: '#' },
];

export const CONTACT_INFO: ContactInfo[] = [
  {
    label: 'Telefone',
    value: SITE.phone,
    href: `tel:+${SITE.phoneRaw}`,
  },
  {
    label: 'Email',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  { label: 'Endereço', value: SITE.address },
  { label: 'Horário', value: SITE.hours },
];
