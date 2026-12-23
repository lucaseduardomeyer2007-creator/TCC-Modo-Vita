import { Component, OnInit, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';
import type { NivelPermissao, PermissaoMembro } from '../familia';

/**
 * Modal "Editar permissões" da tela Família.
 * Mostra uma linha por pessoa, com o nível de acesso de cada área.
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 */
@Component({
  selector: 'app-modal-permissoes',
  imports: [FormsModule, Icone],
  templateUrl: './modal-permissoes.html',
  styleUrl: './modal-permissoes.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalPermissoes implements OnInit {
  // ===== Dado que a página manda para o modal =====
  readonly permissoes = input<PermissaoMembro[]>([]);

  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly salvar = output<PermissaoMembro[]>();

  /** Cópia editável: a lista da página só muda se a pessoa salvar. */
  protected linhas: PermissaoMembro[] = [];

  protected readonly niveis: NivelPermissao[] = ['Gerenciar', 'Participar', 'Visualizar', 'Sem acesso'];

  ngOnInit(): void {
    this.linhas = this.permissoes().map((p) => ({ ...p }));
  }

  protected salvarPermissoes(): void {
    this.salvar.emit(this.linhas);
  }
}
