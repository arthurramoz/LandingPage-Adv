import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderWithTheme } from '@/test/renderWithTheme';
import ContactForm from './ContactForm';

const fillForm = async () => {
  await userEvent.type(screen.getByLabelText('Nome completo'), 'Maria Silva');
  await userEvent.type(
    screen.getByLabelText('Telefone ou WhatsApp'),
    '(11) 99999-9999',
  );
  await userEvent.type(screen.getByLabelText('Email'), 'maria@exemplo.com');
  await userEvent.type(
    screen.getByLabelText('O que aconteceu'),
    'Trabalhei a mais e não recebi.',
  );
};

const submit = () =>
  userEvent.click(
    screen.getByRole('button', { name: 'Continuar no WhatsApp' }),
  );

describe('ContactForm', () => {
  afterEach(() => vi.restoreAllMocks());

  it('avisa o que falta e não abre o WhatsApp', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    renderWithTheme(<ContactForm chosenArea="" />);

    await submit();

    expect(
      await screen.findByText('Informe seu nome completo.'),
    ).toBeInTheDocument();
    expect(screen.getByText('Selecione o assunto.')).toBeInTheDocument();
    expect(open).not.toHaveBeenCalled();
  });

  it('leva o assunto escolhido e o relato para a mensagem', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue({} as Window);
    renderWithTheme(<ContactForm chosenArea="Direito Trabalhista" />);

    await fillForm();
    await submit();

    const message = decodeURIComponent(String(open.mock.calls[0][0]));
    expect(message).toContain('Direito Trabalhista');
    expect(message).toContain('Trabalhei a mais e não recebi.');
    expect(await screen.findByText(/Mensagem montada/)).toBeInTheDocument();
    expect(screen.queryByText(/bloqueou/)).not.toBeInTheDocument();
  });

  it('oferece um link quando o navegador bloqueia a janela', async () => {
    vi.spyOn(window, 'open').mockReturnValue(null);
    renderWithTheme(<ContactForm chosenArea="Direito de Família" />);

    await fillForm();
    await submit();

    expect(
      await screen.findByRole('link', { name: 'Abrir WhatsApp diretamente' }),
    ).toHaveAttribute('href', expect.stringContaining('wa.me'));
  });
});
