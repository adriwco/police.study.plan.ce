import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import App from '@/App';

import { renderWithProviders } from '../../../../renderWithProviders';

describe('SimuladoScreen', () => {
  it('configura, executa e gera diagnóstico por disciplina ao finalizar', async () => {
    const user = userEvent.setup();
    window.location.hash = '#/simulado';
    renderWithProviders(<App />);

    expect(
      screen.getByRole('heading', { name: /Simulado Cronometrado/ }),
    ).toBeInTheDocument();

    const quantidadeGroup = screen.getByRole('group', { name: 'Quantidade' });
    await user.click(within(quantidadeGroup).getByRole('button', { name: '5q' }));
    await user.click(screen.getByRole('button', { name: 'Iniciar simulado →' }));

    expect(screen.getByText(/QUESTÃO 01 DE 05/)).toBeInTheDocument();
    const radios = screen.getAllByRole('radio');
    await user.click(radios[0]);
    await user.click(screen.getByRole('button', { name: 'Finalizar simulado' }));

    expect(screen.getByText('RESULTADO DO SIMULADO')).toBeInTheDocument();
    expect(screen.getByText('DIAGNÓSTICO POR DISCIPLINA')).toBeInTheDocument();
    expect(document.querySelectorAll('.simulado-review-card')).toHaveLength(5);
    expect(JSON.parse(localStorage.getItem('pcce.simulados')!)).toHaveLength(1);
  });

  it('filtra questões disponíveis conforme a carreira selecionada', async () => {
    const user = userEvent.setup();
    window.location.hash = '#/simulado';
    renderWithProviders(<App />);

    const careerGroup = screen.getByRole('group', { name: 'Carreira-alvo' });
    await user.click(within(careerGroup).getByRole('button', { name: 'Polícia Penal' }));
    const select = screen.getByLabelText('DISCIPLINA') as HTMLSelectElement;
    const optionTexts = Array.from(select.options).map((opt) => opt.text);
    expect(optionTexts.some((text) => text.includes('Lei de Execução Penal'))).toBe(true);
    expect(
      optionTexts.some((text) => text.includes('Direito e Legislação Militar')),
    ).toBe(false);
  });
});
