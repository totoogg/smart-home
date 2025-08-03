import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard/1/2',
    pathMatch: 'full',
  },
  {
    title: 'Login',
    path: 'login',
    loadComponent: async () =>
      import('./core/auth/auth').then((module_) => module_.Auth),
  },
  {
    title: 'Dashboard',
    path: 'dashboard/:dashboardId/:tabId',
    loadComponent: async () =>
      import('./features/overview/overview').then(
        (module_) => module_.Overview,
      ),
  },
  {
    title: '404',
    path: '**',
    loadComponent: async () =>
      import('./features/overview/overview').then(
        (module_) => module_.Overview,
      ),
  },
];
