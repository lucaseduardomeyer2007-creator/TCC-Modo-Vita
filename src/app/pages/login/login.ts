import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LayoutLoginCadastro } from '../../shared/layout-login-cadastro/layout-login-cadastro';
import { PopupSucesso } from '../../shared/popup-sucesso/popup-sucesso';

@Component({
  selector: 'app-login',
  imports: [LayoutLoginCadastro, RouterLink, FormsModule, PopupSucesso],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  protected email = '';
  protected senha = '';
  protected manterConectado = false;
  protected readonly mostrarSenha = signal(false);
  protected readonly sucesso = signal(false);

  protected entrar(form: NgForm): void {
    // Só continua se o e-mail estiver preenchido e em formato válido.
    if (form.invalid) return;

    // Apenas visual por enquanto — a integração com o back-end vem depois.
    console.log('Login (visual):', { email: this.email, manterConectado: this.manterConectado });
    this.sucesso.set(true);
  }

  protected entrarComGoogle(): void {
    console.log('Login com Google (visual)');
  }
}
