import { toast } from 'react-toastify';
import axios, { AxiosError } from 'axios';

const isAxiosErrorWithMessage = (
  err: unknown,
): err is AxiosError<{ message: string }> => {
  return (
    axios.isAxiosError(err) &&
    typeof err.response?.data?.message === 'string'
  );
};

const isAxiosErrorWithNestedMessage = (
  err: unknown,
): err is AxiosError<{ error: { message: string } }> => {
  return (
    axios.isAxiosError(err) &&
    typeof err.response?.data?.error?.message === 'string'
  );
};

const notifyError = (message: string) =>
  toast.error(message, {
    position: 'top-right',
    autoClose: 5000,
  });

const notifySuccess = (message: string) =>
  toast.success(message, {
    position: 'top-right',
    autoClose: 5000,
  });

const errorTranslations: Record<string, string> = {
  'Invalid identifier or password': 'E-mail ou senha inválidos',
  'Too many requests, please try again later.':
    'Muitas requisições, por favor tente novamente mais tarde',
  'The provided current password is invalid': 'Senha antiga incorreta',
  'Username already taken': 'E-mail já esta sendo utilizado',
};

export const getErrorMessage = (err: unknown): string => {
  if (isAxiosErrorWithNestedMessage(err)) {
    return err.response?.data.error.message as string;
  }

  if (isAxiosErrorWithMessage(err)) {
    return err.response?.data.message as string;
  }

  if (err instanceof Error) {
    return err.message;
  }

  if (typeof err === 'string') {
    return err;
  }

  return 'Ocorreu um erro inesperado';
};

const handleError = (err: unknown) => {
  const message = getErrorMessage(err);
  return notifyError(errorTranslations[message] || message);
};

export const handleSuccess = (message: string) => {
  return notifySuccess(message);
};

export default handleError;
