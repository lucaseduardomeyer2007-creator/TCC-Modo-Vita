import { Component, OnInit, input, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';
import { deCampoData, paraCampoData } from '../../../shared/datas';
import type { Categoria, Compromisso } from '../calendario'; // só os tipos (evita import circular)

/**
 * Modal "Novo compromisso" da tela Calendário.
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 * A data começa no dia selecionado no calendário (input `dataInicial`).
 */
@Component({
  selector: 'app-modal-compromisso',
  imports: [FormsModule, Icone],
  templateUrl: './modal-compromisso.html',
  styleUrl: './modal-compromisso.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalCompromisso implements OnInit {
  // ===== Dado que a página manda para o modal =====
  readonly dataInicial = input(new Date());
  /** Categorias que aparecem no campo de escolha (as mesmas da legenda do calendário). */
  readonly categorias = input<Categoria[]>([]);

  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly criar = output<Compromisso>();

  // ===== Valores dos campos =====
  protected titulo = '';
  protected data = ''; // "2026-10-05", formato do <input type="date">
  protected horario = '';
  protected responsavel = '';
  protected categoria: Categoria | '' = '';

  ngOnInit(): void {
    this.data = paraCampoData(this.dataInicial());
  }

  protected criarCompromisso(form: NgForm): void {
    if (form.invalid || !this.categoria) return;

    this.criar.emit({
      titulo: this.titulo.trim(),
      data: deCampoData(this.data),
      horario: this.horario,
      responsavel: this.responsavel.trim(),
      categoria: this.categoria,
    });
  }
}
