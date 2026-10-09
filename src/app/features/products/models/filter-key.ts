/**
 * Chaves canônicas dos níveis de filtro.
 *
 * ⚠️ REGRA DE MANUTENÇÃO
 *
 * Os DADOS dos filtros moram em `config/filters.json`.
 * Os TIPOS moram aqui — e precisam ser mantidos em sincronia.
 *
 * Ao adicionar/remover um filtro:
 *   1. Atualize `FilterKey` abaixo.
 *   2. Atualize o array `filters` em `config/filters.json`.
 *
 * Motivo: o TypeScript não consegue inferir uma união literal
 * a partir de um JSON importado — o tipo seria `string`.
 * Manter o tipo em código garante type-safety em todo o app.
 */

import { FILTERS_CONFIG } from '@config/filters';

/** Chaves canônicas dos níveis. Derivadas do array `filters`. */
export type FilterKey = (typeof FILTERS_CONFIG.filters)[number]['key'];
// → 'brand' | 'category' | 'granularity' | 'phase' | 'weight' | 'flavor'

/** Definição de um nível de filtro. */
export type FilterDefinition = (typeof FILTERS_CONFIG.filters)[number];

/** Chaves de ícones válidas. */
export type FilterIconKey = keyof typeof FILTERS_CONFIG.icons;

/** Chaves de imagens válidas. */
export type FilterImageKey = keyof typeof FILTERS_CONFIG.images;
