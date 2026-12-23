import { Component, OnInit, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Icone } from '../../../shared/icone/icone';
import type { Membro, NivelPermissao, PermissaoMembro } from '../familia';

/** Dados que o modal entrega para a página quando as mudanças são salvas. */
export interface AlteracaoMembro {
  nome: string;
  papel: Membro['papel'];
  rotinaTarefas: NivelPermissao;
  financeiro: NivelPermissao;
}

/**
 * Modal "Ver perfil e permissões" da tela Família.
 * Mostra os dados da pessoa e deixa trocar o papel e as permissões dela.
 * Segue o mesmo modelo do modal "Convidar pessoa" (veja PASSO-A-PASSO-MODAL.md).
 */
@Component({
  selector: 'app-modal-membro',
  imports: [FormsModule, Icone],
  templateUrl: './modal-membro.html',
  styleUrl: './modal-membro.scss',
  host: { '(document:keydown.escape)': 'fechar.emit()' },
})
export class ModalMembro implements OnInit {
  // ===== Dados que a página manda para o modal =====
  readonly membro = input.required<Membro>();
  /** Pode não existir ainda: aí as permissões começam em "Participar". */
  readonly permissao = input<PermissaoMembro | undefined>(undefined);

  // ===== Eventos que o modal manda para a página =====
  readonly fechar = output<void>();
  readonly salvar = output<AlteracaoMembro>();

  // ===== Valores dos campos =====
  protected papel: Membro['papel'] = 'Membro';
  protected rotinaTarefas: NivelPermissao = 'Participar';
  protected financeiro: NivelPermissao = 'Participar';

  // ===== Opções =====
  protected readonly papeis: Membro['papel'][] = ['Membro', 'Administrador'];
  protected readonly niveis: NivelPermissao[] = ['Gerenciar', 'Participar', 'Visualizar', 'Sem acesso'];

  ngOnInit(): void {
    this.papel = this.membro().papel;
    this.rotinaTarefas = this.permissao()?.rotinaTarefas ?? 'Participar';
    this.financeiro = this.permissao()?.financeiro ?? 'Participar';
  }

  protected salvarMembro(): void {
    this.salvar.emit({
      nome: this.membro().nome,
      papel: this.papel,
      rotinaTarefas: this.rotinaTarefas,
      financeiro: this.financeiro,
    });
  }
}
