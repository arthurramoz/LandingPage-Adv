import { Icon } from '@iconify/react';
import { StyledArrowLink } from './styles';

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
  tone?: 'dark' | 'light';
}

const TextLink = ({ href, children, tone = 'dark' }: TextLinkProps) => (
  <StyledArrowLink href={href} $tone={tone}>
    {children}
    <Icon icon="mdi:arrow-right" aria-hidden="true" />
  </StyledArrowLink>
);

export default TextLink;
