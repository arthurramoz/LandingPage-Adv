import { AnchorHTMLAttributes, ReactNode } from 'react';
import { StyledLink } from './styles';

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
  <StyledLink href={href} $tone={tone} {...rest}>
    {children}
  </StyledLink>
);

export default TextLink;
