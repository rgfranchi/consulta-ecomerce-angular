import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full',
  },
  // {
  //   path: '',
  //   loadChildren: () => import('@features/home/home.routes').then((m) => m.HOME_ROUTES),
  // },
  {
    path: 'products',
    loadChildren: () => import('@features/products/products.routes').then((m) => m.PRODUCTS_ROUTES),
  },
  {
    path: '',
    loadChildren: () => import('@features/legal/legal.routes').then((m) => m.LEGAL_ROUTES),
  },
  {
    path: 'institucional',
    loadChildren: () =>
      import('@features/institucional/institucional.routes').then((m) => m.INSTITUCIONAL_ROUTES),
  },
  {
    path: 'legal',
    loadChildren: () => import('@features/legal/legal.routes').then((m) => m.LEGAL_ROUTES),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
