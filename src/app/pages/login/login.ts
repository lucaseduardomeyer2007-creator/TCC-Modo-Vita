import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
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
  private timerHome?: ReturnType<typeof setTimeout>;

  constructor(private readonly router: Router) {}

  protected entrar(form: NgForm): void {
    // Só continua se todos os campos obrigatórios estiverem preenchidos e válidos.
    if (form.invalid) return;

    // Apenas visual por enquanto — a integração com o back-end vem depois.
    console.log('Login (visual):', { email: this.email, manterConectado: this.manterConectado });
    this.sucesso.set(true);
    // Mostra o pop-up por um instante e segue para a Home.
    this.timerHome = setTimeout(() => this.irParaHome(), 1500);
  }

  protected irParaHome(): void {
    clearTimeout(this.timerHome);
    this.sucesso.set(false);
    this.router.navigate(['/home']);
  }

  protected entrarComGoogle(): void {
    console.log('Login com Google (visual)');
  }
}
