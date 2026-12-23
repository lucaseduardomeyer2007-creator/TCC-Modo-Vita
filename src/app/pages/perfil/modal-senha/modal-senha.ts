import { Component, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';

/** Dados que o modal entrega para a página quando a senha é trocada. */
export interface TrocaSenha {
  senhaAtual: string;
  novaSenha: string;
}

/**
 * Modal "Alterar senha" da tela Perfil.
 * A nova senha precisa de 8 caracteres, com letras e números, e ser digitada duas vezes igual.
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 */
@Component({
  selector: 'app-modal-senha',
  imports: [FormsModule, Icone],
  templateUrl: './modal-senha.html',
  styleUrl: './modal-senha.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalSenha {
  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly salvar = output<TrocaSenha>();

  // ===== Valores dos campos =====
  protected senhaAtual = '';
  protected novaSenha = '';
  protected confirmacao = '';
  protected mostrarSenhas = false;

  /** Pelo menos 8 caracteres, com ao menos uma letra e um número. */
  protected readonly regraSenha = '(?=.*[A-Za-z])(?=.*\\d).{8,}';

  protected confirmacaoDiferente(): boolean {
    return this.confirmacao !== '' && this.confirmacao !== this.novaSenha;
  }

  protected salvarSenha(form: NgForm): void {
    if (form.invalid || this.confirmacao !== this.novaSenha) return;

    this.salvar.emit({ senhaAtual: this.senhaAtual, novaSenha: this.novaSenha });
  }
}
