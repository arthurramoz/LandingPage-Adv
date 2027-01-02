import { getSite } from '@/services/content.service';
import { LogoRoot, Mark } from './styles';

const Logo = () => (
  <LogoRoot>
    <Mark viewBox="0 0 64 64" aria-hidden="true">
      <path d="M25 3.5V30.5M25 46.5V49A10.5 10.5 0 1 1 14.5 38.5H60.5" />
    </Mark>
    {getSite().brand}
  </LogoRoot>
);

export default Logo;
