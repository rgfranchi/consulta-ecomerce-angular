import { Routes } from '@angular/router';

export const HOME_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@features/home/home-page/home-page').then(m => m.HomePage),
  },
];