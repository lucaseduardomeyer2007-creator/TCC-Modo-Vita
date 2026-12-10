import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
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
  private readonly router = inject(Router);

  protected readonly menu: ItemMenu[] = [
    { rotulo: 'Home', icone: 'home', rota: '/home' },
    { rotulo: 'Família', icone: 'familia', rota: '/familia' },
    { rotulo: 'Financeiro', icone: 'financeiro', rota: '/financeiro' },
    { rotulo: 'Rotina', icone: 'rotina', rota: '/rotina' },
    { rotulo: 'Calendário', icone: 'calendario', rota: '/calendario' },
    { rotulo: 'Tarefas', icone: 'tarefas', rota: '/tarefas' },
    { rotulo: 'Notificações', icone: 'sino', rota: '/notificacoes' },
    { rotulo: 'Relatórios', icone: 'relatorios', rota: '/relatorios' },
  ];

  /** Páginas que ficam fora do menu principal (rodapé do menu e perfil), usadas na trilha do topo. */
  private readonly outrasPaginas: ItemMenu[] = [
    { rotulo: 'Perfil', icone: 'usuario', rota: '/perfil' },
    { rotulo: 'Configurações', icone: 'config', rota: '/configuracoes' },
    { rotulo: 'Suporte / Contato', icone: 'suporte', rota: '/suporte' },
  ];

  /** URL atual, atualizada a cada navegação. */
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );

  /** Nome da página atual, mostrado na trilha do topo ("Seu espaço familiar / Família"). */
  protected readonly paginaAtual = computed(
    () =>
      [...this.menu, ...this.outrasPaginas].find((i) => i.rota && this.url().startsWith(i.rota))?.rotulo ?? 'Home',
  );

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
