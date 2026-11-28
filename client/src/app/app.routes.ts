import { Routes } from '@angular/router';
import { Styleguide } from './features/styleguide/styleguide';

export const routes: Routes = [
  { path: 'styleguide', component: Styleguide },
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },

  {
    path: 'auth',
    loadChildren: () => import('./layouts/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },

  {
    path: 'auth',
    loadChildren: () => import('./layouts/dashboard/dasboard.routes').then((m) => m.APP_ROUTES),
  },
  {
    path: '**',
    redirectTo: 'auth/login',
  },
];
