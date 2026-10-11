import {
  provideTablerIcons,
  type TablerIcon,
  IconBowl,
  IconBox,
  IconDog,
  IconHelpCircle,
  IconPaw,
  IconScale,
  IconIceCream,
  IconDroplet,
  IconBone,
  IconBabyCarriage,
  IconCircle,
  IconCircleDot,
  IconExternalLink,
} from '@tabler/icons-angular';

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
 * - `filters`: definição dos níveis (ordem, label, tipo).
 * - `icons`:   mapa valor → componente Tabler.
 * - `images`:  mapa valor → caminho da imagem.
 */
export const FILTERS_CONFIG = {
  filters: [
    { key: 'brand', label: 'Marca', type: 'image', showLabel: false },
    { key: 'category', label: 'Categoria', type: 'icon', showLabel: true },
    { key: 'granularity', label: 'Granularidade', type: 'icon', showLabel: true },
    { key: 'phase', label: 'Fase', type: 'icon', showLabel: true },
    { key: 'weight', label: 'Peso', type: 'text', showLabel: true },
    { key: 'flavor', label: 'Sabor', type: 'icon', showLabel: true },
  ] as const,

  icons: {
    default: IconHelpCircle,
    category: IconBox,
    phase: IconPaw,
    weight: IconScale,
    flavor: IconIceCream,
    'racao-seca': IconBowl,
    'racao-umida': IconDroplet,
    petiscos: IconBone,
    filhote: IconBabyCarriage,
    adulto: IconDog,
    senior: IconCircleDot,
    medios: IconCircle,
    grandes: IconCircleDot,
    mini: IconCircle,
  } as const satisfies Record<string, TablerIcon>,

  images: {
    default: 'assets/images/filters/default.svg',
    premier: 'assets/images/brands/premier.svg',
    'royal-canin': 'assets/images/brands/royal-canin.svg',
    golden: 'assets/images/brands/golden.svg',
    whiskas: 'assets/images/brands/whiskas.svg',
    petz: 'assets/images/brands/petz.svg',
  },
} as const;

// ============================================================================
// 4. Tipos derivados da config
// ============================================================================

/** Chaves canônicas dos níveis, derivadas do array `filters`. */
export type FilterKey = (typeof FILTERS_CONFIG.filters)[number]['key'];
// → 'brand' | 'category' | 'granularity' | 'phase' | 'weight' | 'flavor'

/** Definição de um nível de filtro. */
export type FilterDefinition = (typeof FILTERS_CONFIG.filters)[number];

// ============================================================================
// 5. Provider dos ícones
// ============================================================================

/**
 * Registra todos os ícones do TABLER_ICON_MAP no Angular.
 *
 * Uso: `providers: [provideAppIcons(), ...]`
 */
export function provideAppIcons() {
  const icons = Object.fromEntries(
    Object.values(FILTERS_CONFIG.icons).map((component) => [
      (component as TablerIcon).name,
      component,
    ]),
  );
  return provideTablerIcons(icons);
}
