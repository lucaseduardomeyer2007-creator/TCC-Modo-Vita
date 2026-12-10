import { Component, signal } from '@angular/core';
import { Icone } from '../../shared/icone/icone';
import { Aviso, PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';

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
  imports: [Icone, PopupSucesso],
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

  // ===== Pop-up de sucesso — simula as ações até existir back-end =====
  protected readonly aviso = signal<Aviso | null>(null);

  protected avisar(titulo: string): void {
    this.aviso.set({ titulo, mensagem: 'Por enquanto é uma simulação: nada é salvo até o back-end ficar pronto.' });
  }
}
