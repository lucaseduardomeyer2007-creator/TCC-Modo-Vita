import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Cadastro } from './pages/cadastro/cadastro';

export const routes: Routes = [
  // Por enquanto o app abre no login. Quando a Home existir, é só trocar aqui.
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login, title: 'Entrar | Modo Vitta' },
  { path: 'cadastro', component: Cadastro, title: 'Criar conta | Modo Vitta' },
  // { path: 'home', component: Home }, // <- será criada depois
  { path: '**', redirectTo: 'login' },
];
