import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon } from '@iconify/react';
import {
  ChevronBadge,
  StyledAnchor,
  StyledButton,
  ButtonVariant,
} from './styles';

interface CommonProps {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  chevron?: boolean;
  children: ReactNode;
}

type AnchorProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonProps = AnchorProps | NativeButtonProps;

const Button = ({
  variant = 'solid',
  fullWidth = false,
  chevron = false,
  children,
  ...rest
}: ButtonProps) => {
  const inner = (
    <>
      <span>{children}</span>
      {chevron && (
        <ChevronBadge $variant={variant} aria-hidden="true">
          <Icon icon="mdi:chevron-right" width={16} height={16} />
        </ChevronBadge>
      )}
    </>
  );

  if ('href' in rest && rest.href) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <StyledAnchor
        $variant={variant}
        $fullWidth={fullWidth}
        $hasChevron={chevron}
        {...anchorProps}
      >
        {inner}
      </StyledAnchor>
    );
  }

  return (
    <StyledButton
      type="button"
      $variant={variant}
      $fullWidth={fullWidth}
      $hasChevron={chevron}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {inner}
    </StyledButton>
  );
};

export default Button;
