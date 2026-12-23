import { Component, computed, signal } from '@angular/core';
import { Icone } from '../../shared/icone/icone';
import { Aviso, PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';
import { MESES, capitalizar } from '../../shared/datas';
import { ModalTransacao, NovaTransacao } from './modal-transacao/modal-transacao';
import { ModalOrcamento, Orcamento } from './modal-orcamento/modal-orcamento';

/** Uma despesa do mês. */
export interface Despesa {
  descricao: string;
  categoria: string;
  responsavel: string;
  valor: number;
  status: 'Pago' | 'A pagar' | 'Atrasado';
}

/** Fatia do gráfico "Para onde vai o dinheiro". */
export interface GastoCategoria {
  categoria: string;
  valor: number;
  cor: string;
}

/** Conta com data de vencimento. */
export interface Vencimento {
  descricao: string;
  data: string; // ex.: "12/10"
  valor: number;
}

type Aba = 'geral' | 'transacoes' | 'metas';

/** Circunferência do anel do gráfico (raio 40). */
const CIRCUNFERENCIA = 2 * Math.PI * 40;

@Component({
  selector: 'app-financeiro',
  imports: [Icone, PopupSucesso, ModalTransacao, ModalOrcamento],
  templateUrl: './financeiro.html',
  styleUrl: './financeiro.scss',
})
export class Financeiro {
  // ===== Dados — vazios até existir back-end =====
  protected readonly receitas = signal(0);
  protected readonly orcamento = signal(0);
  protected readonly despesas = signal<Despesa[]>([]);
  protected readonly gastosPorCategoria = signal<GastoCategoria[]>([]);
  protected readonly vencimentos = signal<Vencimento[]>([]);
  protected readonly reserva = signal({ guardado: 0, meta: 0 });

  // ===== Estado só da tela =====
  protected readonly aba = signal<Aba>('geral');
  private readonly hoje = new Date();
  protected readonly mesReferencia = `${capitalizar(MESES[this.hoje.getMonth()])} de ${this.hoje.getFullYear()}`;
  protected readonly circunferencia = CIRCUNFERENCIA;

  // ===== Valores calculados =====
  protected readonly totalDespesas = computed(() => this.despesas().reduce((s, d) => s + d.valor, 0));
  protected readonly saldo = computed(() => this.receitas() - this.totalDespesas());

  protected readonly usoOrcamento = computed(() =>
    this.orcamento() ? Math.min(100, Math.round((this.totalDespesas() / this.orcamento()) * 100)) : 0,
  );

  protected readonly usoReserva = computed(() => {
    const { guardado, meta } = this.reserva();
    return meta ? Math.min(100, Math.round((guardado / meta) * 100)) : 0;
  });

  /** Fatias do gráfico de rosca: tamanho e posição de cada cor no anel. */
  protected readonly fatias = computed(() => {
    const lista = this.gastosPorCategoria();
    const total = lista.reduce((s, g) => s + g.valor, 0);
    let acumulado = 0;
    return lista.map((g) => {
      const tamanho = total ? (g.valor / total) * CIRCUNFERENCIA : 0;
      const fatia = { ...g, tamanho, deslocamento: -acumulado, porcentagem: total ? Math.round((g.valor / total) * 100) : 0 };
      acumulado += tamanho;
      return fatia;
    });
  });

  protected moeda(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  // ===== Modal "Nova transação" — false = fechado, true = aberto =====
  protected readonly mostrarNovaTransacao = signal(false);

  /** Chamado quando o modal registra a transação (evento `registrar`). */
  protected registrarTransacao(transacao: NovaTransacao): void {
    // Apenas visual por enquanto — quando houver back-end, a transação será enviada para a API aqui.
    console.log('Nova transação (visual):', transacao);
    this.mostrarNovaTransacao.set(false);
    this.avisar(transacao.tipo === 'Despesa' ? 'Despesa registrada com sucesso!' : 'Receita registrada com sucesso!');
  }

  // ===== Modal "Editar orçamento" — false = fechado, true = aberto =====
  protected readonly mostrarOrcamento = signal(false);

  /** Valores atuais, para o modal já abrir preenchido. */
  protected readonly orcamentoAtual = computed<Orcamento>(() => ({
    limite: this.orcamento(),
    metaReserva: this.reserva().meta,
  }));

  /** Chamado quando o modal salva o orçamento (evento `salvar`). */
  protected salvarOrcamento(orcamento: Orcamento): void {
    // Apenas visual por enquanto — quando houver back-end, o orçamento será enviado para a API aqui.
    console.log('Orçamento (visual):', orcamento);
    this.mostrarOrcamento.set(false);
    this.avisar('Orçamento atualizado com sucesso!');
  }

  // ===== Pop-up de sucesso — simula as ações até existir back-end =====
  protected readonly aviso = signal<Aviso | null>(null);

  protected avisar(titulo: string): void {
    this.aviso.set({ titulo, mensagem: 'Por enquanto é uma simulação: nada é salvo até o back-end ficar pronto.' });
  }
}
