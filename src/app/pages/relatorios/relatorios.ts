import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icone } from '../../shared/icone/icone';
import { Aviso, PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';
import { MESES, capitalizar } from '../../shared/datas';
import { Exportacao, ModalExportar } from './modal-exportar/modal-exportar';

/** Receitas e despesas de um mês (gráfico de barras). */
export interface PontoHistorico {
  mes: string; // ex.: "Out"
  receitas: number;
  despesas: number;
}

/** Uma linha da tabela "Resumo por categoria" (também vira fatia da rosca). */
export interface ResumoCategoria {
  categoria: string;
  planejado: number;
  registrado: number;
  cor: string;
}

type Aba = 'financeiro' | 'rotina';

/** Circunferência do anel do gráfico (raio 40). */
const CIRCUNFERENCIA = 2 * Math.PI * 40;

@Component({
  selector: 'app-relatorios',
  imports: [Icone, PopupSucesso, RouterLink, ModalExportar],
  templateUrl: './relatorios.html',
  styleUrl: './relatorios.scss',
})
export class Relatorios {
  // ===== Dados — vazios até existir back-end =====
  protected readonly receitas = signal(0);
  protected readonly orcamento = signal(0);
  protected readonly historico = signal<PontoHistorico[]>([]);
  protected readonly categorias = signal<ResumoCategoria[]>([]);

  // ===== Estado só da tela =====
  protected readonly aba = signal<Aba>('financeiro');
  protected readonly mostrarReceitas = signal(true);
  protected readonly mostrarDespesas = signal(true);
  private readonly hoje = new Date();
  protected readonly mesReferencia = `${capitalizar(MESES[this.hoje.getMonth()])} de ${this.hoje.getFullYear()}`;
  protected readonly circunferencia = CIRCUNFERENCIA;

  // ===== Valores calculados =====
  protected readonly totalDespesas = computed(() => this.categorias().reduce((s, c) => s + c.registrado, 0));
  protected readonly disponivel = computed(() => this.receitas() - this.totalDespesas());

  protected readonly usoOrcamento = computed(() =>
    this.orcamento() ? Math.round((this.totalDespesas() / this.orcamento()) * 100) : 0,
  );

  /** Maior valor do histórico: as barras são desenhadas em proporção a ele. */
  protected readonly maiorValor = computed(() =>
    Math.max(1, ...this.historico().flatMap((p) => [p.receitas, p.despesas])),
  );

  /** Fatias do gráfico de rosca: tamanho e posição de cada cor no anel. */
  protected readonly fatias = computed(() => {
    const lista = this.categorias();
    const total = this.totalDespesas();
    let acumulado = 0;
    return lista.map((c) => {
      const tamanho = total ? (c.registrado / total) * CIRCUNFERENCIA : 0;
      const fatia = {
        ...c,
        tamanho,
        deslocamento: -acumulado,
        porcentagem: total ? Math.round((c.registrado / total) * 100) : 0,
      };
      acumulado += tamanho;
      return fatia;
    });
  });

  /** Altura da barra em % da área do gráfico. */
  protected altura(valor: number): number {
    return (valor / this.maiorValor()) * 100;
  }

  /** Quanto do planejado já foi usado (0 a 100, para a barra). */
  protected uso(c: ResumoCategoria): number {
    return c.planejado ? Math.min(100, Math.round((c.registrado / c.planejado) * 100)) : 0;
  }

  protected moeda(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  // ===== Modal "Exportar relatório" — false = fechado, true = aberto =====
  protected readonly mostrarExportar = signal(false);

  /** Chamado quando o modal exporta o relatório (evento `exportar`). */
  protected exportarRelatorio(exportacao: Exportacao): void {
    // Apenas visual por enquanto — quando houver back-end, o arquivo será gerado aqui.
    console.log('Exportar relatório (visual):', exportacao);
    this.mostrarExportar.set(false);
    this.avisar('Relatório exportado com sucesso!');
  }

  // ===== Pop-up de sucesso — simula as ações até existir back-end =====
  protected readonly aviso = signal<Aviso | null>(null);

  protected avisar(titulo: string): void {
    this.aviso.set({ titulo, mensagem: 'Por enquanto é uma simulação: nada é salvo até o back-end ficar pronto.' });
  }
}
