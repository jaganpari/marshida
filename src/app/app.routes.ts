
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Marshida Internet Services LLC | Dubai'
  },
  {
    path: 'services/:slug',
    loadComponent: () =>
      import('./pages/service-detail/service-detail')
        .then(m => m.ServiceDetail)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
