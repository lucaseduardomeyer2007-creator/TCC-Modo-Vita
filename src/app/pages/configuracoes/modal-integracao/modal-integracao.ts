import { Component, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';

/** Dados que o modal entrega para a página quando a integração é configurada. */
export interface Integracao {
  servico: string; // ex.: "Google Agenda"
  direcao: 'Enviar' | 'Receber' | 'Os dois';
  categorias: string[]; // categorias do calendário que serão sincronizadas
}

/**
 * Modal "Configurar integração" da tela Configurações.
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 * Nada é conectado de verdade: só os dados da escolha vão para a página.
 */
@Component({
  selector: 'app-modal-integracao',
  imports: [FormsModule, Icone],
  templateUrl: './modal-integracao.html',
  styleUrl: './modal-integracao.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalIntegracao {
  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly conectar = output<Integracao>();

  // ===== Valores dos campos =====
  protected servico = 'Google Agenda';
  protected direcao: Integracao['direcao'] = 'Os dois';
  /** Categorias marcadas (as mesmas da legenda do Calendário). */
  protected marcadas: Record<string, boolean> = { 'Saúde': true, Escola: true, Casa: true, 'Família': true };
  protected tentouSalvar = false;

  // ===== Opções =====
  protected readonly servicos = ['Google Agenda', 'Outlook', 'Apple iCloud'];
  protected readonly direcoes: { valor: Integracao['direcao']; rotulo: string }[] = [
    { valor: 'Enviar', rotulo: 'Só enviar' },
    { valor: 'Receber', rotulo: 'Só receber' },
    { valor: 'Os dois', rotulo: 'Os dois' },
  ];
  protected readonly categorias = Object.keys(this.marcadas);

  protected escolhidas(): string[] {
    return this.categorias.filter((c) => this.marcadas[c]);
  }

  protected conectarAgenda(form: NgForm): void {
    this.tentouSalvar = true;
    if (form.invalid || this.escolhidas().length === 0) return;

    this.conectar.emit({ servico: this.servico, direcao: this.direcao, categorias: this.escolhidas() });
  }
}
