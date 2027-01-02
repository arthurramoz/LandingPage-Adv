import { ReactNode } from 'react';
import Icon from '@/components/ui/Icon/Icon';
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
          <Icon name="alert" size={18} />
          {error}
        </>
      )}
    </ErrorMessage>
  </FieldRoot>
);

export default Field;
