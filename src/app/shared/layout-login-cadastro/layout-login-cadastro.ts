import { Component, signal } from '@angular/core';

/**
 * Layout compartilhado entre Login e Cadastro:
 * painel verde à esquerda + área do formulário à direita (<ng-content>).
 */
@Component({
  selector: 'app-layout-login-cadastro',
  templateUrl: './layout-login-cadastro.html',
  styleUrl: './layout-login-cadastro.scss',
})
export class LayoutLoginCadastro {
  /** Fica false se a imagem public/images/familia.jpg não existir. */
  protected readonly temFoto = signal(true);
}
