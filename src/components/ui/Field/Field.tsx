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
    <ErrorMessage id={`${id}-error`} aria-live="polite">
      {error && (
        <>
          <Icon
            icon="mdi:alert-circle-outline"
            width={16}
            height={16}
            aria-hidden="true"
          />
          {error}
        </>
      )}
    </ErrorMessage>
  </FieldRoot>
);

export default Field;
