import Image from 'next/image';
import { GoldDivider } from '@/components/Shared/styles';
import {
  AboutSection,
  AboutContent,
  AboutImageArea,
  AboutImageWrapper,
  AboutExperienceBadge,
  BadgeNumber,
  BadgeText,
  AboutTextArea,
  AboutTag,
  AboutTitle,
  AboutDescription,
  AboutStats,
  AboutStatItem,
  AboutStatNumber,
  AboutStatLabel,
} from './styles';

const STATS = [
  { number: '15+', label: 'Anos de Experiência' },
  { number: '1.200+', label: 'Casos Resolvidos' },
  { number: '98%', label: 'Clientes Satisfeitos' },
];

const About = () => {
  return (
    <AboutSection id="sobre">
      <AboutContent>
        <AboutImageArea>
          <AboutImageWrapper>
            <Image
              src="/img/about-advogada.jpg"
              alt="Dra. Solange em seu escritório de advocacia"
              width={420}
              height={520}
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </AboutImageWrapper>
          <AboutExperienceBadge>
            <BadgeNumber>15+</BadgeNumber>
            <BadgeText>
              Anos de
              <br />
              Experiência
            </BadgeText>
          </AboutExperienceBadge>
        </AboutImageArea>

        <AboutTextArea>
          <AboutTag>Sobre</AboutTag>
          <GoldDivider style={{ margin: '0 0 1rem 0' }} />
          <AboutTitle>Compromisso com a Justiça e com Você</AboutTitle>

          <AboutDescription>
            Com mais de 15 anos de atuação, a Dra. Solange construiu uma
            trajetória marcada pela dedicação aos seus clientes e pela busca
            incansável por resultados justos. Formada em Direito com
            especializações em áreas estratégicas, atua com ética, transparência
            e o comprometimento que cada caso exige.
          </AboutDescription>

          <AboutDescription>
            Acreditamos que cada cliente merece um atendimento personalizado,
            com escuta ativa e soluções jurídicas sob medida. Nosso escritório
            combina experiência sólida com uma abordagem moderna e humanizada do
            Direito.
          </AboutDescription>

          <AboutStats>
            {STATS.map(stat => (
              <AboutStatItem key={stat.label}>
                <AboutStatNumber>{stat.number}</AboutStatNumber>
                <AboutStatLabel>{stat.label}</AboutStatLabel>
              </AboutStatItem>
            ))}
          </AboutStats>
        </AboutTextArea>
      </AboutContent>
    </AboutSection>
  );
};

export default About;
