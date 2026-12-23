import { Component, signal } from '@angular/core';
import { Icone } from '../../shared/icone/icone';
import { Aviso, PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';
import { ModalFoto } from './modal-foto/modal-foto';
import { ModalSenha } from './modal-senha/modal-senha';
import { Compartilhamento, ModalCompartilhamento } from './modal-compartilhamento/modal-compartilhamento';

/** Dados pessoais do usuário logado. */
export interface DadosPerfil {
  nome: string;
  iniciais: string;
  papel: string; // ex.: "Administradora"
  familia: string;
  membroDesde: string; // ex.: "setembro de 2026"
  email: string;
  nascimento: string; // formato do <input type="date">: "1988-03-12"
  telefone: string;
  cidade: string;
  apelido: string;
}

/** Uma responsabilidade do usuário na família (card "Minha participação"). */
export interface Participacao {
  titulo: string;
  descricao: string;
  icone: string;
}

@Component({
  selector: 'app-perfil',
  imports: [Icone, PopupSucesso, ModalFoto, ModalSenha, ModalCompartilhamento],
  templateUrl: './perfil.html',
  styleUrl: './perfil.scss',
})
export class Perfil {
  // ===== Dados — vazios até existir back-end =====
  protected readonly perfil = signal<DadosPerfil>({
    nome: '',
    iniciais: '',
    papel: '',
    familia: '',
    membroDesde: '',
    email: '',
    nascimento: '',
    telefone: '',
    cidade: '',
    apelido: '',
  });

  protected readonly participacoes = signal<Participacao[]>([]);

  /** Data da última troca de senha (vazio = nunca alterada). */
  protected readonly senhaAlteradaEm = signal('');

  protected readonly idiomas = ['Português (Brasil)', 'English', 'Español'];
  protected readonly fusos = ['São Paulo (GMT-3)', 'Manaus (GMT-4)', 'Rio Branco (GMT-5)', 'Fernando de Noronha (GMT-2)'];

  // ===== Modal "Alterar foto" — false = fechado, true = aberto =====
  protected readonly mostrarFoto = signal(false);

  /** Chamado quando o modal salva a foto (evento `salvar`). */
  protected salvarFoto(foto: File): void {
    // Apenas visual por enquanto — quando houver back-end, a foto será enviada para a API aqui.
    console.log('Nova foto (visual):', foto.name, foto.type, foto.size + ' bytes');
    this.mostrarFoto.set(false);
    this.avisar('Foto alterada com sucesso!');
  }

  // ===== Modal "Alterar senha" — false = fechado, true = aberto =====
  protected readonly mostrarSenha = signal(false);

  /** Chamado quando o modal troca a senha (evento `salvar`). */
  protected salvarSenha(): void {
    // Apenas visual por enquanto — quando houver back-end, a troca será enviada para a API aqui.
    // As senhas nunca vão para o console.
    this.mostrarSenha.set(false);
    this.avisar('Senha alterada com sucesso!');
  }

  // ===== Modal "Revisar compartilhamento" — false = fechado, true = aberto =====
  protected readonly mostrarCompartilhamento = signal(false);

  /** Chamado quando o modal salva as escolhas (evento `salvar`). */
  protected salvarCompartilhamento(escolhas: Compartilhamento): void {
    // Apenas visual por enquanto — quando houver back-end, as escolhas serão enviadas para a API aqui.
    console.log('Compartilhamento (visual):', escolhas);
    this.mostrarCompartilhamento.set(false);
    this.avisar('Compartilhamento atualizado com sucesso!');
  }

  // ===== Pop-up de sucesso — simula as ações até existir back-end =====
  protected readonly aviso = signal<Aviso | null>(null);

  protected avisar(titulo: string): void {
    this.aviso.set({ titulo, mensagem: 'Por enquanto é uma simulação: nada é salvo até o back-end ficar pronto.' });
  }
}
