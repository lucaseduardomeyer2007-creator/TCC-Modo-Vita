import { Component, input, output } from '@angular/core';

/** Texto do pop-up. As páginas guardam um `signal<Aviso | null>`: null = fechado. */
export interface Aviso {
  titulo: string;
  mensagem: string;
}

/**
 * Pop-up simples de sucesso, usado no Login, no Cadastro e nos botões de ação
 * das páginas logadas (Convidar pessoa, Nova tarefa, Nova transação...).
 */
@Component({
  selector: 'app-popup-sucesso',
  templateUrl: './popup-sucesso.html',
  styleUrl: './popup-sucesso.scss',
})
export class PopupSucesso {
  readonly titulo = input.required<string>();
  readonly mensagem = input('');
  readonly fechar = output<void>();
}
