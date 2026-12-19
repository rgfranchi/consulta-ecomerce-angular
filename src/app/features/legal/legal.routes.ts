import { Routes } from '@angular/router';

export const LEGAL_ROUTES: Routes = [
  {
    path: 'politica-de-privacidade',
    loadComponent: () =>
      import('@features/legal/pages/privacy-policy-page/privacy-policy-page').then(
        (m) => m.PrivacyPolicyPage,
      ),
  },
  {
    path: 'politica-de-cookies',
    loadComponent: () =>
      import('@features/legal/pages/cookies-policy-page/cookies-policy-page').then(
        (m) => m.CookiesPolicyPage,
      ),
  },
  {
    path: 'termos-e-condicoes',
    loadComponent: () =>
      import('@features/legal/pages/terms-page/terms-page').then((m) => m.TermsPage),
  },
];
