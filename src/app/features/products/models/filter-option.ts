/**
 * Uma opção de filtro — ex: "Royal Canin", "Filhote", "Todas".
 * - `id`: chave canônica (usada para imagem, seleção, query).
 * - `alt`: texto alternativo (acessibilidade) — nome legível.
 * - `title`: tooltip — nome legível (ex: a palavra buscada).
 * - `enabled`: permite o backend desabilitar opções fora da cascata.
 */
export interface FilterOption {
  id: string;
  alt: string;
  title: string;
  enabled: boolean;
}
