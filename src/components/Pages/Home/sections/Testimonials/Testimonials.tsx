import { Icon } from '@iconify/react';
import {
  SectionTitle,
  SectionSubtitle,
  GoldDivider,
} from '@/components/Shared/styles';
import {
  TestimonialsSection,
  TestimonialsGrid,
  TestimonialCard,
  TestimonialQuote,
  TestimonialText,
  TestimonialAuthor,
  TestimonialAvatar,
  TestimonialAuthorInfo,
  TestimonialName,
  TestimonialRole,
  TestimonialStars,
} from './styles';

const TESTIMONIALS = [
  {
    text: 'A Dra. Solange foi fundamental na resolução do meu caso. Atendimento impecável, sempre disponível para tirar dúvidas e com uma dedicação que raramente se encontra.',
    name: 'Maria Carolina S.',
    role: 'Cliente — Direito de Família',
    initials: 'MC',
  },
  {
    text: 'Profissionalismo e competência definem o trabalho dela. Conseguiu resolver uma questão trabalhista que eu já considerava perdida. Recomendo de olhos fechados.',
    name: 'João Pedro R.',
    role: 'Cliente — Direito Trabalhista',
    initials: 'JP',
  },
  {
    text: 'Excelente advogada! Me senti acolhida desde o primeiro contato. Ela explica tudo de forma clara e conduz o processo com muita segurança e transparência.',
    name: 'Ana Beatriz L.',
    role: 'Cliente — Direito Cível',
    initials: 'AB',
  },
];

const Stars = () => (
  <TestimonialStars aria-label="Avaliação 5 estrelas">
    {Array.from({ length: 5 }).map((_, i) => (
      // eslint-disable-next-line react/no-array-index-key
      <Icon key={i} icon="mdi:star" aria-hidden="true" />
    ))}
  </TestimonialStars>
);

const Testimonials = () => {
  return (
    <TestimonialsSection id="depoimentos">
      <SectionTitle>O Que Nossos Clientes Dizem</SectionTitle>
      <GoldDivider />
      <SectionSubtitle>
        A confiança dos nossos clientes é o nosso maior reconhecimento.
      </SectionSubtitle>

      <TestimonialsGrid>
        {TESTIMONIALS.map(testimonial => (
          <TestimonialCard key={testimonial.name}>
            <TestimonialQuote>&ldquo;</TestimonialQuote>
            <Stars />
            <TestimonialText>{testimonial.text}</TestimonialText>
            <TestimonialAuthor>
              <TestimonialAvatar>{testimonial.initials}</TestimonialAvatar>
              <TestimonialAuthorInfo>
                <TestimonialName>{testimonial.name}</TestimonialName>
                <TestimonialRole>{testimonial.role}</TestimonialRole>
              </TestimonialAuthorInfo>
            </TestimonialAuthor>
          </TestimonialCard>
        ))}
      </TestimonialsGrid>
    </TestimonialsSection>
  );
};

export default Testimonials;
