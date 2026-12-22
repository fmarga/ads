import { describe, expect, test } from 'vitest';
import { PlanoModel } from '../entities/plano.model.js';
import { ServicoPlano } from './plano.service.js';

describe('ServicoPlano.alteraCustoMensal', () => {
  test('altera o custo e atualiza a data da última modificação', () => {
    const servico = new ServicoPlano();
    const plano = new PlanoModel(
      1,
      'Internet 150MB',
      49.9,
      new Date('2025-01-01'),
      'Internet fibra 150MB',
    );
    const hoje = new Date('2025-06-15');

    servico.alteraCustoMensal(plano, 59.9, hoje);

    expect(plano.custoMensal).toBe(59.9);
    expect(plano.data).toEqual(hoje);
  });
});
