/**
 * Normaliza um texto para uso como chave.
 *
 * Regras:
 *  - Remove acentos (á → a, ç → c, ñ → n, etc).
 *  - Substitui qualquer caractere não alfanumérico por `_`.
 *  - Converte para minúsculas.
 *  - Remove `_` do início e do fim.
 *
 * Exemplos:
 *  - "Royal Canin"      → "royal_canin"
 *  - "Premier®"         → "premier"
 *  - "Ração Premium"    → "racao_premium"
 *  - "Golden & Formosa" → "golden_formosa"
 *  - "Peixaria São João" → "peixaria_sao_joao"
 */
export function normalizeKey(text: string): string {
  if (!text) return '';

  return text
    .normalize('NFD') // decompõe acentos
    .replace(/[\u0300-\u036f]/g, '') // remove diacríticos (á → a, ç → c)
    .replace(/[^a-zA-Z0-9]+/g, '_') // não-alfanuméricos → _
    .toLowerCase()
    .replace(/^_+|_+$/g, ''); // remove _ do início/fim
}
