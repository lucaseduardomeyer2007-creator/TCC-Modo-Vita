import { Component, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';

/** Dados que o modal entrega para a página quando a tarefa é criada. */
export interface NovaTarefa {
  titulo: string;
  responsavel: string;
  horario: string; // "07:30"
  repeticao: string; // ex.: "Toda semana"
}

/**
 * Modal "Nova tarefa" da tela Tarefas.
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md):
 * ele só avisa a página pelos `output`s `fechar` e `criar`.
 */
@Component({
  selector: 'app-modal-tarefa',
  imports: [FormsModule, Icone],
  templateUrl: './modal-tarefa.html',
  styleUrl: './modal-tarefa.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalTarefa {
  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly criar = output<NovaTarefa>();

  // ===== Valores dos campos =====
  protected titulo = '';
  protected responsavel = '';
  protected horario = '';
  protected repeticao = 'Não se repete';

  // ===== Opções =====
  protected readonly repeticoes = ['Não se repete', 'Todo dia', 'Dias úteis', 'Toda semana', 'Todo mês'];

  protected criarTarefa(form: NgForm): void {
    if (form.invalid) return;

    this.criar.emit({
      titulo: this.titulo.trim(),
      responsavel: this.responsavel.trim(),
      horario: this.horario,
      repeticao: this.repeticao,
    });
  }
}
