const PATHS = {
  menu: 'M4 8h16M4 16h16',
  close: 'M6 6l12 12M18 6L6 18',
  alert: 'M12 8v5M12 16.5v.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  whatsapp:
    'M3.5 20.5l1.3-4.4a8.4 8.4 0 1 1 3.2 3.1zM9 8.2c-.9.9-.6 2.5 1.2 4.4s3.6 2.3 4.6 1.3l.5-.6-2-1.3-1 .8c-.9-.4-1.6-1.1-2-2l.7-1-1.3-2z',
} as const;

interface IconProps {
  name: keyof typeof PATHS;
  size?: number;
}

const Icon = ({ name, size = 22 }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={PATHS[name]} />
  </svg>
);

export default Icon;
