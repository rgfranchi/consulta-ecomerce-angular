import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'institucional/sobre', renderMode: RenderMode.Prerender },
  { path: 'institucional/como-funciona', renderMode: RenderMode.Prerender },
  { path: 'institucional/faq', renderMode: RenderMode.Prerender },
  { path: 'institucional/divulgacao-de-afiliados', renderMode: RenderMode.Prerender },
  { path: 'legal/termos-e-condicoes', renderMode: RenderMode.Prerender },
  { path: 'legal/politica-de-privacidade', renderMode: RenderMode.Prerender },
  { path: 'legal/politica-de-cookies', renderMode: RenderMode.Prerender },
  { path: 'products', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Client },
];
