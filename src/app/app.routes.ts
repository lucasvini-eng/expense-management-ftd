import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guards';

export const routes: Routes = [
  {
    path: 'auth',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/layout/auth-layout').then((m) => m.AuthLayout),
    children: [
      {
        path: 'login',
        title: 'Entrar | Expense Management',
        loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
      },
      {
        path: 'register',
        title: 'Criar conta | Expense Management',
        loadComponent: () => import('./features/auth/register/register').then((m) => m.Register),
      },
      { path: '', pathMatch: 'full', redirectTo: 'login' },
    ],
  },
  {
    path: 'inicio',
    title: 'Início | Expense Management',
    canActivate: [authGuard],
    loadComponent: () => import('./features/dashboard/home').then((m) => m.Home),
  },
  {
    path: 'privacidade',
    title: 'Política de privacidade | Expense Management',
    loadComponent: () => import('./features/auth/privacy/privacy').then((m) => m.Privacy),
  },
  { path: '**', redirectTo: 'auth/login' },
];
