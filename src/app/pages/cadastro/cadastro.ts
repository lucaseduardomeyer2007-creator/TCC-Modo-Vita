import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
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
  private timerHome?: ReturnType<typeof setTimeout>;

  constructor(private readonly router: Router) {}

  protected criarConta(form: NgForm): void {
    // Só continua se todos os campos obrigatórios estiverem preenchidos e válidos.
    if (form.invalid) return;

    // Apenas visual por enquanto — a integração com o back-end vem depois.
    console.log('Cadastro (visual):', { nome: this.nome, email: this.email, aceitouTermos: this.aceitouTermos });
    this.sucesso.set(true);
    // Mostra o pop-up por um instante e segue para a Home.
    this.timerHome = setTimeout(() => this.irParaHome(), 1500);
  }

  protected irParaHome(): void {
    clearTimeout(this.timerHome);
    this.sucesso.set(false);
    this.router.navigate(['/home']);
  }

  protected cadastrarComGoogle(): void {
    console.log('Cadastro com Google (visual)');
  }
}
