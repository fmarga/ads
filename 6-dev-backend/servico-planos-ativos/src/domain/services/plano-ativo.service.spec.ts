import { describe, expect, test } from 'vitest';
import { ServicoPlanoAtivo } from './plano-ativo.service.js';

describe('ServicoPlanoAtivo', () => {
  const servico = new ServicoPlanoAtivo();
  const hoje = new Date('2025-06-15');

  test('fim da validade depois de hoje: ativo', () => {
    expect(servico.estaAtivo(new Date('2025-06-16'), hoje)).toBe(true);
  });

  test('fim da validade antes de hoje: inativo', () => {
    expect(servico.estaAtivo(new Date('2025-06-14'), hoje)).toBe(false);
  });

  test('fim da validade igual a hoje: inativo', () => {
    expect(servico.estaAtivo(new Date('2025-06-15'), hoje)).toBe(false);
  });
});
