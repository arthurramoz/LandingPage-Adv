import Button from '@/components/ui/Button/Button';
import Disclosure from '@/components/ui/Disclosure/Disclosure';
import { Container, Section } from '@/components/ui/Layout/styles';
import { getPracticeAreas } from '@/services/content.service';
import { PracticeArea } from '@/types/content';
import { AreaDetails, AreasHeader, Column, Summary } from './styles';

interface AreasProps {
  onChooseArea: (areaTitle: string) => void;
}

interface DetailsProps extends AreasProps {
  area: PracticeArea;
}

const Details = ({ area, onChooseArea }: DetailsProps) => (
  <AreaDetails>
    <Summary>
      <p>{area.description}</p>
      <Button href="#contato" onClick={() => onChooseArea(area.fullTitle)}>
        Falar sobre isso
      </Button>
    </Summary>
    <Column>
      <h4>Situações comuns</h4>
      <ul>
        {area.situations.map(situation => (
          <li key={situation}>{situation}</li>
        ))}
      </ul>
    </Column>
    <Column>
      <h4>O que trazer</h4>
      <ul>
        {area.documents.map(document => (
          <li key={document}>{document}</li>
        ))}
      </ul>
    </Column>
  </AreaDetails>
);

const Areas = ({ onChooseArea }: AreasProps) => (
  <Section id="areas">
    <Container>
      <AreasHeader>
        <h2>Em que posso ajudar</h2>
        <p>
          Abra o assunto mais próximo do seu. Se não encontrar, escreva mesmo
          assim.
        </p>
      </AreasHeader>
      <Disclosure
        size="large"
        items={getPracticeAreas().map(area => ({
          id: `area-${area.slug}`,
          title: area.title,
          content: <Details area={area} onChooseArea={onChooseArea} />,
        }))}
      />
    </Container>
  </Section>
);

export default Areas;
