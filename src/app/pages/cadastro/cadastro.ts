import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LayoutLoginCadastro } from '../../shared/layout-login-cadastro/layout-login-cadastro';
import { PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';

@Component({
  selector: 'app-cadastro',
  imports: [LayoutLoginCadastro, RouterLink, FormsModule, PopupSucesso],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss',
})
export class Cadastro {
  protected nome = '';
  protected email = '';
  protected senha = '';
  protected aceitouTermos = false;
  protected readonly mostrarSenha = signal(false);
  protected readonly sucesso = signal(false);

  protected criarConta(form: NgForm): void {
    // Só continua se o e-mail estiver preenchido e em formato válido.
    if (form.invalid) return;

    // Apenas visual por enquanto — a integração com o back-end vem depois.
    console.log('Cadastro (visual):', { nome: this.nome, email: this.email, aceitouTermos: this.aceitouTermos });
    this.sucesso.set(true);
  }

  protected cadastrarComGoogle(): void {
    console.log('Cadastro com Google (visual)');
  }
}
