import { AnchorHTMLAttributes, ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { StyledArrowLink } from './styles';

interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  tone?: 'dark' | 'light';
}

const TextLink = ({
  href,
  children,
  tone = 'dark',
  ...rest
}: TextLinkProps) => (
  <StyledArrowLink href={href} $tone={tone} {...rest}>
    {children}
    <Icon icon="mdi:arrow-right" aria-hidden="true" />
  </StyledArrowLink>
);

export default TextLink;
