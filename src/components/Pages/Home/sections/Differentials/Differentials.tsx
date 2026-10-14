import { Icon } from '@iconify/react';
import {
  SectionTitle,
  SectionSubtitle,
  GoldDivider,
} from '@/components/Shared/styles';
import {
  DiffSection,
  DiffGrid,
  DiffItem,
  DiffIcon,
  DiffTitle,
  DiffDescription,
} from './styles';

const DIFFERENTIALS = [
  {
    icon: 'mdi:account-heart',
    title: 'Atendimento Humanizado',
    description:
      'Cada cliente é único. Ouvimos suas necessidades com empatia e traçamos estratégias personalizadas.',
  },
  {
    icon: 'mdi:clock-check-outline',
    title: 'Agilidade e Eficiência',
    description:
      'Respostas rápidas e acompanhamento constante do andamento processual para sua tranquilidade.',
  },
  {
    icon: 'mdi:shield-lock-outline',
    title: 'Sigilo e Ética',
    description:
      'Compromisso total com a confidencialidade e os mais altos padrões éticos da advocacia.',
  },
  {
    icon: 'mdi:certificate-outline',
    title: 'Experiência Comprovada',
    description:
      'Anos de prática e atualização constante garantem a melhor estratégia para o seu caso.',
  },
];

const Differentials = () => {
  return (
    <DiffSection id="diferenciais">
      <SectionTitle>Por Que Nos Escolher</SectionTitle>
      <GoldDivider />
      <SectionSubtitle>
        Nosso compromisso é oferecer um serviço jurídico de excelência, com
        valores que fazem a diferença.
      </SectionSubtitle>

      <DiffGrid>
        {DIFFERENTIALS.map(diff => (
          <DiffItem key={diff.title}>
            <DiffIcon>
              <Icon icon={diff.icon} aria-hidden="true" />
            </DiffIcon>
            <DiffTitle>{diff.title}</DiffTitle>
            <DiffDescription>{diff.description}</DiffDescription>
          </DiffItem>
        ))}
      </DiffGrid>
    </DiffSection>
  );
};

export default Differentials;
