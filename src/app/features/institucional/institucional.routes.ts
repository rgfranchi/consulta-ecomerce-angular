import { Routes } from '@angular/router';

export const INSTITUCIONAL_ROUTES: Routes = [
  {
    path: 'faq',
    loadComponent: () =>
      import('@features/institucional/pages/faq-page/faq-page').then((m) => m.FaqPage),
  },
  {
    path: 'sobre',
    loadComponent: () =>
      import('@features/institucional/pages/sobre-page/sobre-page').then((m) => m.SobrePage),
  },
  {
    path: 'como-funciona',
    loadComponent: () =>
      import('@features/institucional/pages/como-funciona-page/como-funciona-page').then(
        (m) => m.ComoFuncionaPage,
      ),
  },
  {
    path: 'divulgacao-de-afiliados',
    loadComponent: () =>
      import('@features/institucional/pages/divulgacao-de-afiliados-page/divulgacao-de-afiliados-page').then(
        (m) => m.DivulgacaoDeAfiliadosPage,
      ),
  },
];
