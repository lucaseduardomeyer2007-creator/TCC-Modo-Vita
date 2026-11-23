import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Icone } from '../icone/icone';

interface ItemMenu {
  rotulo: string;
  icone: string;
  /** Rota da página. Vazio = página ainda não criada (o item aparece, mas não navega). */
  rota?: string;
}

/**
 * Estrutura das telas logadas: menu lateral, barra superior e rodapé.
 * O conteúdo de cada página (Home, Família, ...) aparece no <router-outlet>.
 */
@Component({
  selector: 'app-layout-app',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Icone],
  templateUrl: './layout-app.html',
  styleUrl: './layout-app.scss',
})
export class LayoutApp {
  constructor(private readonly router: Router) {}

  protected readonly menu: ItemMenu[] = [
    { rotulo: 'Home', icone: 'home', rota: '/home' },
    { rotulo: 'Família', icone: 'familia' },
    { rotulo: 'Financeiro', icone: 'financeiro' },
    { rotulo: 'Saúde', icone: 'saude' },
    { rotulo: 'Rotina', icone: 'rotina' },
    { rotulo: 'Calendário', icone: 'calendario' },
    { rotulo: 'Tarefas', icone: 'tarefas' },
    { rotulo: 'Notificações', icone: 'sino' },
    { rotulo: 'Relatórios', icone: 'relatorios' },
  ];

  // Dados do usuário/família — ficam vazios até existir back-end.
  protected readonly usuario = signal({ nome: '', iniciais: '' });
  protected readonly familia = signal({ nome: '' });
  protected readonly notificacoes = signal(0);

  /** Controla o menu lateral no celular. */
  protected readonly menuAberto = signal(false);

  protected sair(): void {
    // Sem back-end ainda: apenas volta para o login.
    this.router.navigate(['/login']);
  }
}
