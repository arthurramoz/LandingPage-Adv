import { ReactNode } from 'react';
import { Description, Eyebrow, Title, Wrapper } from './styles';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  tone?: 'dark' | 'light';
  as?: 'h1' | 'h2';
}

const SectionHeading = ({
  eyebrow,
  title,
  description,
  tone = 'dark',
  as = 'h2',
}: SectionHeadingProps) => (
  <Wrapper>
    <Eyebrow $tone={tone}>{eyebrow}</Eyebrow>
    <Title as={as} $tone={tone}>
      {title}
    </Title>
    {description && <Description $tone={tone}>{description}</Description>}
  </Wrapper>
);

export default SectionHeading;
