import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface CookieCategory {
  category: string;
  purpose: string;
  consent: string;
}

const COOKIE_CATEGORIES: readonly CookieCategory[] = [
  {
    category: 'Essenciais',
    purpose:
      'Garantir o funcionamento básico do site, a segurança e o acesso ao painel administrativo.',
    consent: 'Não. São necessários para o funcionamento do site.',
  },
  {
    category: 'Métricas de audiência',
    purpose:
      'Acompanhar o número de visitantes, a origem dos acessos, as pesquisas, os filtros utilizados e as ofertas mais clicadas.',
    consent: 'Não, desde que sejam utilizados apenas dados efetivamente anônimos.',
  },
];

@Component({
  templateUrl: './cookies-policy-page.html',
  styleUrl: './cookies-policy-page.css',
  imports: [RouterLink],
})
export class CookiesPolicyPage {
  readonly categories = COOKIE_CATEGORIES;
}
