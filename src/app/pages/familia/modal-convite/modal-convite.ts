import { Component, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';

/** Dados que o modal entrega para a página quando o convite é enviado. */
export interface Convite {
  nome: string;
  email: string;
  parentesco: string;
  papel: 'Membro' | 'Administrador';
}

/**
 * Modal "Convidar pessoa" da tela Família.
 *
 * Como a página usa:
 *   @if (mostrarConvite()) {
 *     <app-modal-convite (fechar)="..." (enviar)="..." />
 *   }
 *
 * O modal não decide nada sozinho: ele só avisa a página pelos `output`s
 * (`fechar` e `enviar`). Quem abre, fecha e mostra o pop-up de sucesso é a página.
 */
@Component({
  selector: 'app-modal-convite',
  imports: [FormsModule, Icone],
  templateUrl: './modal-convite.html',
  styleUrl: './modal-convite.scss',
  // Escuta a tecla Esc na página inteira enquanto o modal existe na tela.
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalConvite {
  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly enviar = output<Convite>();

  // ===== Valores dos campos (ligados com [(ngModel)] no HTML) =====
  protected nome = '';
  protected email = '';
  protected parentesco = '';
  protected papel: Convite['papel'] = 'Membro';

  // ===== Opções dos campos de escolha =====
  protected readonly parentescos = ['Mãe', 'Pai', 'Filho(a)', 'Cônjuge', 'Avô/Avó', 'Irmão(ã)', 'Outro'];
  protected readonly papeis: Convite['papel'][] = ['Membro', 'Administrador'];

  protected enviarConvite(form: NgForm): void {
    // Só continua se todos os campos obrigatórios estiverem preenchidos e válidos.
    if (form.invalid) return;

    this.enviar.emit({
      nome: this.nome.trim(),
      email: this.email.trim(),
      parentesco: this.parentesco,
      papel: this.papel,
    });
  }
}
