import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Cadastro } from './pages/cadastro/cadastro';
import { Home } from './pages/home/home';
import { LayoutApp } from './shared/layout-app/layout-app';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login, title: 'Entrar | Modo Vitta' },
  { path: 'cadastro', component: Cadastro, title: 'Criar conta | Modo Vitta' },

  // Telas logadas: todas usam o LayoutApp (menu lateral + topo + rodapé).
  // Novas páginas (Família, Financeiro, ...) entram aqui em "children".
  {
    path: '',
    component: LayoutApp,
    children: [{ path: 'home', component: Home, title: 'Home | Modo Vitta' }],
  },

  { path: '**', redirectTo: 'login' },
];
