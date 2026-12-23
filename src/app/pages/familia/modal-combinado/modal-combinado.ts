import { Component, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';
import type { Combinado } from '../familia';

/**
 * Modal "Novo combinado" da tela Família (card "Combinados da casa").
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 */
@Component({
  selector: 'app-modal-combinado',
  imports: [FormsModule, Icone],
  templateUrl: './modal-combinado.html',
  styleUrl: './modal-combinado.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalCombinado {
  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly criar = output<Combinado>();

  // ===== Valores dos campos =====
  protected titulo = '';
  protected descricao = '';
  protected icone = 'familia';

  /** Ícones que a pessoa pode escolher para o combinado. */
  protected readonly icones = [
    { nome: 'familia', rotulo: 'Família' },
    { nome: 'coracao', rotulo: 'Cuidado' },
    { nome: 'tarefas', rotulo: 'Tarefas' },
    { nome: 'relogio', rotulo: 'Horários' },
    { nome: 'financeiro', rotulo: 'Dinheiro' },
    { nome: 'lua', rotulo: 'Descanso' },
  ];

  protected criarCombinado(form: NgForm): void {
    if (form.invalid) return;

    this.criar.emit({
      titulo: this.titulo.trim(),
      descricao: this.descricao.trim(),
      icone: this.icone,
    });
  }
}
