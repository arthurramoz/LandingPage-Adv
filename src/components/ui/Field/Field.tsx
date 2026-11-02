import { ReactNode } from 'react';
import { Icon } from '@iconify/react';
import { ErrorMessage, FieldRoot, Label } from './styles';

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}

const Field = ({ id, label, error, children }: FieldProps) => (
  <FieldRoot>
    <Label htmlFor={id}>{label}</Label>
    {children}
    {error && (
      <ErrorMessage role="alert">
        <Icon icon="mdi:alert-circle-outline" aria-hidden="true" />
        {error}
      </ErrorMessage>
    )}
  </FieldRoot>
);

export default Field;
