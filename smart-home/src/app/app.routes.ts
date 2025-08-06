import type { Routes } from '@angular/router';
import { authGuard } from './core/auth/guards/auth-guard';
import { loginGuard } from './core/auth/guards/login-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard/1/2',
    pathMatch: 'full',
  },
  {
    title: 'Login',
    path: 'login',
    canActivate: [loginGuard],
    loadComponent: async () =>
      import('./core/auth/auth').then((module_) => module_.Auth),
  },
  {
    title: 'Dashboard',
    path: 'dashboard/:dashboardId/:tabId',
    canActivate: [authGuard],
    loadComponent: async () =>
      import('./features/overview/overview').then(
        (module_) => module_.Overview,
      ),
  },
  {
    title: '404',
    path: '**',
    loadComponent: async () =>
      import('./features/not-found/not-found').then(
        (module_) => module_.NotFound,
      ),
  },
];
