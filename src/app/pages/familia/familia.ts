import { Component, signal } from '@angular/core';
import { Icone } from '../../shared/icone/icone';
import { Aviso, PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';
import { Convite, ModalConvite } from './modal-convite/modal-convite';

/** Pessoa que faz parte da família. */
export interface Membro {
  nome: string;
  iniciais: string;
  parentesco: string; // ex.: "Mãe", "Filho"
  idade: number | null;
  papel: 'Administrador' | 'Membro';
  descricao: string; // frase curta sobre a pessoa
}

/** Permissões de cada pessoa por área do app. */
export type NivelPermissao = 'Gerenciar' | 'Participar' | 'Visualizar' | 'Sem acesso';

export interface PermissaoMembro {
  nome: string;
  rotinaTarefas: NivelPermissao;
  financeiro: NivelPermissao;
  saude: NivelPermissao;
}

/** Regra combinada entre a família (ex.: "Todo mundo participa"). */
export interface Combinado {
  titulo: string;
  descricao: string;
  icone: string;
}

@Component({
  selector: 'app-familia',
  imports: [Icone, PopupSucesso, ModalConvite],
  templateUrl: './familia.html',
  styleUrl: './familia.scss',
})
export class Familia {
  // ===== Dados — vazios até existir back-end =====
  protected readonly nomeFamilia = signal('');
  protected readonly membros = signal<Membro[]>([]);
  protected readonly permissoes = signal<PermissaoMembro[]>([]);
  protected readonly combinados = signal<Combinado[]>([]);

  /** Opções do campo "Permissão inicial" do convite. */
  protected readonly papeis = ['Membro', 'Administrador'];

  // ===== Modal "Convidar pessoa" — false = fechado, true = aberto =====
  protected readonly mostrarConvite = signal(false);

  /** Chamado quando o modal envia o convite (evento `enviar`). */
  protected convidar(convite: Convite): void {
    // Apenas visual por enquanto — quando houver back-end, o convite será enviado para a API aqui.
    console.log('Convite (visual):', convite);
    this.mostrarConvite.set(false);
    this.avisar('Convite enviado com sucesso!');
  }

  // ===== Pop-up de sucesso — simula as ações até existir back-end =====
  protected readonly aviso = signal<Aviso | null>(null);

  protected avisar(titulo: string): void {
    this.aviso.set({ titulo, mensagem: 'Por enquanto é uma simulação: nada é salvo até o back-end ficar pronto.' });
  }
}
