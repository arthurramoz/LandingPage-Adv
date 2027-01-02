import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { ButtonTone, StyledAnchor, StyledButton } from './styles';

interface CommonProps {
  tone?: ButtonTone;
  children: ReactNode;
}

type AnchorProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

const Button = ({
  tone = 'dark',
  children,
  ...rest
}: AnchorProps | NativeButtonProps) =>
  rest.href === undefined ? (
    <StyledButton type="button" $tone={tone} {...rest}>
      {children}
    </StyledButton>
  ) : (
    <StyledAnchor $tone={tone} {...rest}>
      {children}
    </StyledAnchor>
  );

export default Button;
