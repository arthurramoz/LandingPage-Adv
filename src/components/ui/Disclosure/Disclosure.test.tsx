import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { renderWithTheme } from '@/test/renderWithTheme';
import Disclosure from './Disclosure';

const items = [
  { id: 'familia', title: 'Família', content: 'Divórcio e guarda' },
  { id: 'trabalho', title: 'Trabalho', content: 'Rescisão e horas extras' },
];

describe('Disclosure', () => {
  afterEach(() => {
    window.location.hash = '';
  });

  it('abre um assunto de cada vez', async () => {
    renderWithTheme(<Disclosure items={items} />);
    expect(screen.getByText('Divórcio e guarda')).toBeVisible();

    await userEvent.click(screen.getByRole('button', { name: 'Trabalho' }));

    expect(screen.getByText('Rescisão e horas extras')).toBeVisible();
    expect(screen.getByText('Divórcio e guarda')).not.toBeVisible();
  });

  it('abre direto o assunto do endereço da página', () => {
    window.location.hash = 'trabalho';
    renderWithTheme(<Disclosure items={items} />);

    expect(screen.getByText('Rescisão e horas extras')).toBeVisible();
  });
});
