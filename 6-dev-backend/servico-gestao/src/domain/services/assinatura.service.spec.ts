import { describe, expect, test } from 'vitest';
import {
  AssinaturaModel,
  TipoConsultaAssinatura,
} from '../entities/assinatura.model.js';
import { ServicoAssinatura } from './assinatura.service.js';

function criaAssinatura(dataUltimoPagamento: Date): AssinaturaModel {
  return new AssinaturaModel(
    1,
    1,
    1,
    new Date('2025-01-01'),
    new Date('2025-01-01'),
    dataUltimoPagamento,
    50,
    'Assinatura de teste',
  );
}

describe('ServicoAssinatura.status', () => {
  const servico = new ServicoAssinatura();
  // Data fixa para o resultado não depender do dia em que roda o teste
  const hoje = new Date('2025-06-15');

  test('pago há 29 dias: ATIVO', () => {
    const assinatura = criaAssinatura(new Date('2025-05-17'));
    expect(servico.status(assinatura, hoje)).toBe('ATIVO');
  });

  test('pago há exatamente 30 dias: CANCELADO', () => {
    const assinatura = criaAssinatura(new Date('2025-05-16'));
    expect(servico.status(assinatura, hoje)).toBe('CANCELADO');
  });

  test('pago há 31 dias: CANCELADO', () => {
    const assinatura = criaAssinatura(new Date('2025-05-15'));
    expect(servico.status(assinatura, hoje)).toBe('CANCELADO');
  });

  test('fidelidade vencida mas pago há 10 dias: ATIVO', () => {
    const assinatura = criaAssinatura(new Date('2025-06-05'));
    expect(servico.status(assinatura, hoje)).toBe('ATIVO');
  });

  test('fimValidade é 30 dias depois do último pagamento', () => {
    const assinatura = criaAssinatura(new Date('2025-05-16'));
    expect(servico.fimValidade(assinatura)).toEqual(new Date('2025-06-15'));
  });
});

describe('ServicoAssinatura.filtraPorTipo', () => {
  const servico = new ServicoAssinatura();
  const hoje = new Date('2025-06-15');
  const ativa = criaAssinatura(new Date('2025-12-31'));
  const cancelada = criaAssinatura(new Date('2025-01-31'));
  const assinaturas = [ativa, cancelada];

  test('TODOS devolve todas as assinaturas', () => {
    expect(
      servico.filtraPorTipo(assinaturas, TipoConsultaAssinatura.TODOS, hoje),
    ).toEqual([ativa, cancelada]);
  });

  test('ATIVOS devolve só as ativas', () => {
    expect(
      servico.filtraPorTipo(assinaturas, TipoConsultaAssinatura.ATIVOS, hoje),
    ).toEqual([ativa]);
  });

  test('CANCELADOS devolve só as canceladas', () => {
    expect(
      servico.filtraPorTipo(
        assinaturas,
        TipoConsultaAssinatura.CANCELADOS,
        hoje,
      ),
    ).toEqual([cancelada]);
  });
});

describe('ServicoAssinatura.criaNovaAssinatura', () => {
  test('fidelidade começa hoje e termina 365 dias depois', () => {
    const servico = new ServicoAssinatura();
    const hoje = new Date('2025-06-15');

    const nova = servico.criaNovaAssinatura(3, 5, 10.99, 'Teste', hoje);

    expect(nova.inicioFidelidade).toEqual(hoje);
    expect(nova.fimFidelidade).toEqual(new Date('2026-06-15'));
    expect(nova.dataUltimoPagamento).toEqual(hoje);
  });
});

describe('ServicoAssinatura.registraPagamento', () => {
  const servico = new ServicoAssinatura();

  test('pagamento mais recente: atualiza a data do último pagamento', () => {
    const assinatura = criaAssinatura(new Date('2025-01-01'));
    const atualizou = servico.registraPagamento(
      assinatura,
      new Date('2025-02-01'),
    );
    expect(atualizou).toBe(true);
    expect(assinatura.dataUltimoPagamento).toEqual(new Date('2025-02-01'));
  });

  test('pagamento mais antigo: mantém a data do último pagamento', () => {
    const assinatura = criaAssinatura(new Date('2025-01-01'));
    const atualizou = servico.registraPagamento(
      assinatura,
      new Date('2024-12-01'),
    );
    expect(atualizou).toBe(false);
    expect(assinatura.dataUltimoPagamento).toEqual(new Date('2025-01-01'));
  });
});
