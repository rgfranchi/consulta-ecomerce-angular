/**
 * Ambiente de desenvolvimento contra a API real.
 * Usar quando precisar testar contra o backend de dev.
 *
 * Rodar: `ng serve --configuration=dev-real`
 */
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:5678/webhook',
};
