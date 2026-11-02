import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { StyledAnchor, StyledButton, ButtonVariant } from './styles';

interface CommonProps {
  variant?: ButtonVariant;
  arrow?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

type AnchorProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonProps = AnchorProps | NativeButtonProps;

const Button = ({
  variant = 'solid',
  arrow = true,
  fullWidth = false,
  children,
  ...rest
}: ButtonProps) => {
  const content = (
    <>
      {children}
      {arrow && <Icon icon="mdi:arrow-top-right" aria-hidden="true" />}
    </>
  );

  if ('href' in rest && rest.href) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <StyledAnchor $variant={variant} $fullWidth={fullWidth} {...anchorProps}>
        {content}
      </StyledAnchor>
    );
  }

  return (
    <StyledButton
      type="button"
      $variant={variant}
      $fullWidth={fullWidth}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </StyledButton>
  );
};

export default Button;
