import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Cadastro } from './pages/cadastro/cadastro';
import { Home } from './pages/home/home';
import { Familia } from './pages/familia/familia';
import { Tarefas } from './pages/tarefas/tarefas';
import { Rotina } from './pages/rotina/rotina';
import { Calendario } from './pages/calendario/calendario';
import { Financeiro } from './pages/financeiro/financeiro';
import { Notificacoes } from './pages/notificacoes/notificacoes';
import { Perfil } from './pages/perfil/perfil';
import { Configuracoes } from './pages/configuracoes/configuracoes';
import { Suporte } from './pages/suporte/suporte';
import { Relatorios } from './pages/relatorios/relatorios';
import { LayoutApp } from './shared/layout-app/layout-app';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login, title: 'Entrar | Modo Vitta' },
  { path: 'cadastro', component: Cadastro, title: 'Criar conta | Modo Vitta' },

  // Telas logadas: todas usam o LayoutApp (menu lateral + topo + rodapé).
  // Novas páginas entram aqui em "children".
  {
    path: '',
    component: LayoutApp,
    children: [
      { path: 'home', component: Home, title: 'Home | Modo Vitta' },
      { path: 'familia', component: Familia, title: 'Família | Modo Vitta' },
      { path: 'financeiro', component: Financeiro, title: 'Financeiro | Modo Vitta' },
      { path: 'rotina', component: Rotina, title: 'Rotina | Modo Vitta' },
      { path: 'calendario', component: Calendario, title: 'Calendário | Modo Vitta' },
      { path: 'tarefas', component: Tarefas, title: 'Tarefas | Modo Vitta' },
      { path: 'notificacoes', component: Notificacoes, title: 'Notificações | Modo Vitta' },
      { path: 'relatorios', component: Relatorios, title: 'Relatórios | Modo Vitta' },
      { path: 'perfil', component: Perfil, title: 'Meu perfil | Modo Vitta' },
      { path: 'configuracoes', component: Configuracoes, title: 'Configurações | Modo Vitta' },
      { path: 'suporte', component: Suporte, title: 'Suporte / Contato | Modo Vitta' },
    ],
  },

  { path: '**', redirectTo: 'login' },
];
