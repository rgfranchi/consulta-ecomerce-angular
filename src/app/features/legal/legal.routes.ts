import { Routes } from '@angular/router';

export const LEGAL_ROUTES: Routes = [
  {
    path: 'politica-de-privacidade',
    loadComponent: () =>
      import('@features/legal/pages/privacy-policy-page/privacy-policy-page').then(
        (m) => m.PrivacyPolicyPage,
      ),
  },
];
