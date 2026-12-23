import { Component, OnInit, input, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';

/** Dados que o modal entrega para a página quando o relatório é exportado. */
export interface Exportacao {
  formato: 'PDF' | 'Planilha';
  periodo: string; // ex.: "Este mês"
  secoes: string[]; // partes do relatório que vão no arquivo
}

/** Partes do relatório de cada aba. */
const SECOES: Record<'financeiro' | 'rotina', string[]> = {
  financeiro: ['Resumo do mês', 'Receitas e despesas', 'Despesas por categoria', 'Resumo por categoria'],
  rotina: ['Tarefas concluídas', 'Atividades da rotina', 'Participação de cada pessoa'],
};

/**
 * Modal "Exportar relatório" da tela Relatórios.
 * As partes que podem ser exportadas mudam conforme a aba aberta (input `aba`).
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 */
@Component({
  selector: 'app-modal-exportar',
  imports: [FormsModule, Icone],
  templateUrl: './modal-exportar.html',
  styleUrl: './modal-exportar.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalExportar implements OnInit {
  // ===== Dado que a página manda para o modal =====
  readonly aba = input<'financeiro' | 'rotina'>('financeiro');

  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly exportar = output<Exportacao>();

  // ===== Valores dos campos =====
  protected formato: Exportacao['formato'] = 'PDF';
  protected periodo = 'Este mês';
  protected secoes: string[] = [];
  protected marcadas: Record<string, boolean> = {};
  protected tentouSalvar = false;

  // ===== Opções =====
  protected readonly formatos: Exportacao['formato'][] = ['PDF', 'Planilha'];
  protected readonly periodos = ['Este mês', 'Mês passado', 'Últimos 3 meses', 'Este ano'];

  ngOnInit(): void {
    this.secoes = SECOES[this.aba()];
    // Todas começam marcadas.
    this.marcadas = Object.fromEntries(this.secoes.map((s) => [s, true]));
  }

  protected escolhidas(): string[] {
    return this.secoes.filter((s) => this.marcadas[s]);
  }

  protected exportarRelatorio(form: NgForm): void {
    this.tentouSalvar = true;
    if (form.invalid || this.escolhidas().length === 0) return;

    this.exportar.emit({ formato: this.formato, periodo: this.periodo, secoes: this.escolhidas() });
  }
}
