import { Component, signal } from '@angular/core';
import { Icone } from '../../shared/icone/icone';
import { Aviso, PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';
import { Convite, ModalConvite } from './modal-convite/modal-convite';
import { ModalPermissoes } from './modal-permissoes/modal-permissoes';
import { AlteracaoMembro, ModalMembro } from './modal-membro/modal-membro';
import { ModalCombinado } from './modal-combinado/modal-combinado';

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
}

/** Regra combinada entre a família (ex.: "Todo mundo participa"). */
export interface Combinado {
  titulo: string;
  descricao: string;
  icone: string;
}

@Component({
  selector: 'app-familia',
  imports: [Icone, PopupSucesso, ModalConvite, ModalPermissoes, ModalMembro, ModalCombinado],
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

  // ===== Modal "Editar permissões" — false = fechado, true = aberto =====
  protected readonly mostrarPermissoes = signal(false);

  /** Chamado quando o modal salva as permissões (evento `salvar`). */
  protected salvarPermissoes(permissoes: PermissaoMembro[]): void {
    // Apenas visual por enquanto — quando houver back-end, as permissões serão enviadas para a API aqui.
    console.log('Permissões (visual):', permissoes);
    this.mostrarPermissoes.set(false);
    this.avisar('Permissões atualizadas com sucesso!');
  }

  // ===== Modal "Ver perfil e permissões" — null = fechado, um membro = aberto com essa pessoa =====
  protected readonly membroAberto = signal<Membro | null>(null);

  /** Permissões da pessoa aberta no modal (pode não existir ainda). */
  protected permissaoDe(nome: string): PermissaoMembro | undefined {
    return this.permissoes().find((p) => p.nome === nome);
  }

  /** Chamado quando o modal salva o papel e as permissões da pessoa (evento `salvar`). */
  protected salvarMembro(alteracao: AlteracaoMembro): void {
    // Apenas visual por enquanto — quando houver back-end, as mudanças serão enviadas para a API aqui.
    console.log('Membro (visual):', alteracao);
    this.membroAberto.set(null);
    this.avisar('Perfil atualizado com sucesso!');
  }

  // ===== Modal "Novo combinado" — false = fechado, true = aberto =====
  protected readonly mostrarCombinado = signal(false);

  /** Chamado quando o modal cria o combinado (evento `criar`). */
  protected criarCombinado(combinado: Combinado): void {
    // Apenas visual por enquanto — quando houver back-end, o combinado será enviado para a API aqui.
    console.log('Novo combinado (visual):', combinado);
    this.mostrarCombinado.set(false);
    this.avisar('Combinado criado com sucesso!');
  }

  // ===== Pop-up de sucesso — simula as ações até existir back-end =====
  protected readonly aviso = signal<Aviso | null>(null);

  protected avisar(titulo: string): void {
    this.aviso.set({ titulo, mensagem: 'Por enquanto é uma simulação: nada é salvo até o back-end ficar pronto.' });
  }
}
