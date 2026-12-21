import { provideTablerIcons, type TablerIcon, IconHelpCircle } from '@tabler/icons-angular';

// ============================================================================
// 1. Tipos
// ============================================================================

export type FilterType = 'image' | 'icon' | 'text';

// ============================================================================
// 2. Configuração única
// ============================================================================

/**
 * Configuração completa dos filtros.
 *
 * ⚠️ ORDEM DO ARRAY `filters` = ORDEM DA CASCATA.
 *
 * - `filters`: definição dos níveis (ordem, label, tipo, showLabel).
 * - `icons`:   mapa valor → componente Tabler (usado quando type === 'icon').
 *
 * Imagens de marca (type === 'image') NÃO ficam aqui: o `FilterConfigService`
 * monta a URL `assets/images/brands/<chaveNormalizada>.webp` a partir do id.
 */
export const FILTERS_CONFIG = {
  filters: [
    { key: 'brand', label: 'Marca', type: 'image' as FilterType, showLabel: false },
    { key: 'line', label: 'Linha', type: 'text' as FilterType, showLabel: true },
    { key: 'stage', label: 'Fase', type: 'text' as FilterType, showLabel: true },
    { key: 'breed', label: 'Grão', type: 'text' as FilterType, showLabel: true },
    { key: 'flavor', label: 'Sabor', type: 'text' as FilterType, showLabel: true },
    { key: 'weight', label: 'Peso', type: 'text' as FilterType, showLabel: true },
  ] as const,

  icons: {
    default: IconHelpCircle,
  } as const satisfies Record<string, TablerIcon>,
} as const;

// ============================================================================
// 3. Tipos derivados da config
// ============================================================================

/** Chaves canônicas dos níveis, derivadas do array `filters`. */
export type FilterKey = (typeof FILTERS_CONFIG.filters)[number]['key'];

/** Definição de um nível de filtro. */
export type FilterDefinition = (typeof FILTERS_CONFIG.filters)[number];

// ============================================================================
// 4. Provider dos ícones
// ============================================================================

export function provideAppIcons() {
  const icons = Object.fromEntries(
    Object.values(FILTERS_CONFIG.icons).map((component) => [
      (component as TablerIcon).name,
      component,
    ]),
  );
  return provideTablerIcons(icons);
}
