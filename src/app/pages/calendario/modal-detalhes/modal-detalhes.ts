import { Component, input, output } from '@angular/core';
import { Icone } from '../../../shared/icone/icone';
import { capitalizar } from '../../../shared/datas';
import type { Compromisso } from '../calendario';

/**
 * Modal "Detalhes do compromisso" da tela Calendário (botão "Ver detalhes").
 * Só mostra os dados: não tem formulário.
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 */
@Component({
  selector: 'app-modal-detalhes',
  imports: [Icone],
  templateUrl: './modal-detalhes.html',
  styleUrl: './modal-detalhes.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalDetalhes {
  // ===== Dado que a página manda para o modal =====
  readonly compromisso = input.required<Compromisso>();

  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  /** Pede para a página mostrar o dia do compromisso no calendário. */
  readonly verNoCalendario = output<Date>();

  /** Ex.: "Segunda-feira, 5 de outubro de 2026". */
  protected dataPorExtenso(): string {
    const texto = this.compromisso().data.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    return capitalizar(texto);
  }
}
