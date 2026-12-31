import { Differential, FaqItem, Stat, Testimonial } from '@/types/content';

export const ABOUT_HIGHLIGHTS: string[] = [
  'Atendimento com sigilo, escuta ativa e clareza.',
  'Representação para pessoas e famílias em diferentes áreas.',
  'Orientação estratégica sobre o que realmente importa no seu caso.',
];

const numberFormatter = new Intl.NumberFormat('pt-BR');
const percentFormatter = new Intl.NumberFormat('pt-BR', { style: 'percent' });
const twoDigitFormatter = new Intl.NumberFormat('pt-BR', {
  minimumIntegerDigits: 2,
});

export const STATS: Stat[] = [
  { value: `${numberFormatter.format(15)}+`, label: 'Anos de experiência' },
  { value: `${numberFormatter.format(1200)}+`, label: 'Casos resolvidos' },
  { value: percentFormatter.format(0.98), label: 'Clientes satisfeitos' },
  { value: twoDigitFormatter.format(6), label: 'Áreas de atuação' },
];

export const DIFFERENTIALS: Differential[] = [
  {
    title: 'Atendimento humanizado',
    description:
      'Cada cliente é único. Ouvimos suas necessidades com empatia e traçamos estratégias personalizadas.',
  },
  {
    title: 'Agilidade e eficiência',
    description:
      'Respostas rápidas e acompanhamento constante do andamento processual para sua tranquilidade.',
  },
  {
    title: 'Sigilo e ética',
    description:
      'Compromisso total com a confidencialidade e os mais altos padrões éticos da advocacia.',
  },
  {
    title: 'Experiência comprovada',
    description:
      'Anos de prática e atualização constante garantem a melhor estratégia para o seu caso.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    text: 'A Dra. Solange foi fundamental na resolução do meu caso. Atendimento impecável, sempre disponível para tirar dúvidas e com uma dedicação que raramente se encontra.',
    name: 'Maria Carolina S.',
    role: 'Cliente de Direito de Família',
  },
  {
    text: 'Profissionalismo e competência definem o trabalho dela. Conseguiu resolver uma questão trabalhista que eu já considerava perdida. Recomendo de olhos fechados.',
    name: 'João Pedro R.',
    role: 'Cliente de Direito Trabalhista',
  },
  {
    text: 'Excelente advogada! Me senti acolhida desde o primeiro contato. Ela explica tudo de forma clara e conduz o processo com muita segurança e transparência.',
    name: 'Ana Beatriz L.',
    role: 'Cliente de Direito Cível',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Como funciona a primeira consulta?',
    answer:
      'Você relata o seu caso, a Dra. Solange avalia a situação e explica os caminhos possíveis, prazos e custos envolvidos. O atendimento pode ser presencial ou online.',
  },
  {
    question: 'O que devo levar para a consulta?',
    answer:
      'Documentos pessoais e tudo que se relacione ao caso: contratos, comprovantes, mensagens, notificações e processos já existentes.',
  },
  {
    question: 'Minhas informações ficam em sigilo?',
    answer:
      'Sim. Tudo o que você compartilhar é protegido pelo sigilo profissional e tratado conforme a LGPD.',
  },
  {
    question: 'Como são definidos os honorários?',
    answer:
      'Os honorários são combinados de forma transparente e por escrito antes do início do trabalho, de acordo com a complexidade de cada caso.',
  },
  {
    question: 'O atendimento cobre clientes de outras cidades?',
    answer:
      'Sim. Além do atendimento presencial em São Paulo, há consultas e acompanhamento 100% online para todo o Brasil.',
  },
];
