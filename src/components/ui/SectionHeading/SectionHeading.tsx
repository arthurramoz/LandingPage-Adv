import { ReactNode } from 'react';
import { Description, Title, Wrapper } from './styles';

interface SectionHeadingProps {
  title: ReactNode;
  description?: string;
  tone?: 'dark' | 'light';
  layout?: 'stack' | 'split';
  as?: 'h1' | 'h2';
}

const SectionHeading = ({
  title,
  description,
  tone = 'dark',
  layout = 'stack',
  as = 'h2',
}: SectionHeadingProps) => (
  <Wrapper $layout={layout}>
    <Title as={as} $tone={tone}>
      {title}
    </Title>
    {description && <Description $tone={tone}>{description}</Description>}
  </Wrapper>
);

export default SectionHeading;
