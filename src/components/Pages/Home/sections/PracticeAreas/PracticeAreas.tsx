import { Icon } from '@iconify/react';
import {
  SectionTitle,
  SectionSubtitle,
  GoldDivider,
} from '@/components/Shared/styles';
import {
  AreasSection,
  AreasGrid,
  AreaCard,
  AreaIcon,
  AreaTitle,
  AreaDescription,
  AreaLink,
} from './styles';

const PRACTICE_AREAS = [
  {
    icon: 'mdi:account-group',
    title: 'Direito de Família',
    description:
      'Divórcio, guarda de filhos, pensão alimentícia, inventário e planejamento sucessório com sensibilidade e discrição.',
  },
  {
    icon: 'mdi:briefcase-outline',
    title: 'Direito Trabalhista',
    description:
      'Defesa de direitos trabalhistas, rescisões, horas extras, assédio moral e ações de indenização.',
  },
  {
    icon: 'mdi:gavel',
    title: 'Direito Cível',
    description:
      'Contratos, cobranças, responsabilidade civil, indenizações e resolução de conflitos em geral.',
  },
  {
    icon: 'mdi:shield-check',
    title: 'Direito do Consumidor',
    description:
      'Proteção contra práticas abusivas, cobranças indevidas, defeitos em produtos e serviços.',
  },
  {
    icon: 'mdi:home-city',
    title: 'Direito Imobiliário',
    description:
      'Compra e venda de imóveis, contratos de locação, usucapião e regularização de propriedades.',
  },
  {
    icon: 'mdi:file-document-outline',
    title: 'Direito Previdenciário',
    description:
      'Aposentadorias, benefícios do INSS, revisões de benefícios e planejamento previdenciário.',
  },
];

const PracticeAreas = () => {
  return (
    <AreasSection id="areas">
      <SectionTitle>Áreas de Atuação</SectionTitle>
      <GoldDivider />
      <SectionSubtitle>
        Atendimento especializado nas principais áreas do Direito, com foco na
        solução eficiente do seu problema.
      </SectionSubtitle>

      <AreasGrid>
        {PRACTICE_AREAS.map(area => (
          <AreaCard key={area.title}>
            <AreaIcon>
              <Icon icon={area.icon} aria-hidden="true" />
            </AreaIcon>
            <AreaTitle>{area.title}</AreaTitle>
            <AreaDescription>{area.description}</AreaDescription>
            <AreaLink href="#contato">
              Consultar caso <Icon icon="mdi:arrow-right" aria-hidden="true" />
            </AreaLink>
          </AreaCard>
        ))}
      </AreasGrid>
    </AreasSection>
  );
};

export default PracticeAreas;
