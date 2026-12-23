import { Component, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';

/** Palavra que a pessoa precisa digitar para confirmar. */
const PALAVRA_CONFIRMACAO = 'EXCLUIR';

/**
 * Modal "Solicitar exclusão da conta" da tela Configurações.
 * Como a ação não tem volta, a pessoa marca que entendeu e digita EXCLUIR.
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 */
@Component({
  selector: 'app-modal-exclusao',
  imports: [FormsModule, Icone],
  templateUrl: './modal-exclusao.html',
  styleUrl: './modal-exclusao.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalExclusao {
  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  /** Leva o motivo escolhido (texto vazio = não informado). */
  readonly confirmar = output<string>();

  // ===== Valores dos campos =====
  protected motivo = '';
  protected entendeu = false;
  protected confirmacao = '';

  protected readonly palavra = PALAVRA_CONFIRMACAO;
  protected readonly motivos = [
    'Não uso mais o app',
    'Vou usar outra conta',
    'Preocupação com meus dados',
    'O app não atendeu minha família',
    'Outro motivo',
  ];

  /** Aceita minúsculas e espaços nas pontas: "excluir " também vale. */
  protected palavraCerta(): boolean {
    return this.confirmacao.trim().toUpperCase() === PALAVRA_CONFIRMACAO;
  }

  protected confirmarExclusao(form: NgForm): void {
    if (form.invalid || !this.palavraCerta()) return;
    this.confirmar.emit(this.motivo);
  }
}
