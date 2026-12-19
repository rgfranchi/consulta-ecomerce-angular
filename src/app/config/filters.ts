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
  IconStarFilled,
  IconPlant,
  IconSparkleHighlight,
  IconSparkle,
  IconPlant2,
  IconMichelinStar,
  IconStars,
  IconAsterisk,
  IconBabyBottle,
  IconHeart,
  IconCircleDashedLetterI,
  IconCircleDashedLetterP,
  IconCircleDashedLetterS,
  IconCircleDashedLetterM,
  IconCircleDashedLetterL,
  IconCircleDashedLetterG,
  IconCircleDashedLetterX,
  IconCircleDashedLetterJ,
  IconCircleDashedLetterA,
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
    { key: 'line', label: 'Linha', type: 'icon', showLabel: true },
    { key: 'stage', label: 'Fase', type: 'icon', showLabel: true },
    { key: 'breed', label: 'Grão', type: 'text', showLabel: true },
    { key: 'flavor', label: 'Sabor', type: 'icon', showLabel: true },
    { key: 'weight', label: 'Peso', type: 'text', showLabel: true },
  ] as const,

  icons: {
    default: IconHelpCircle,
    super_premium_natural: IconPlant,
    super_premium: IconSparkleHighlight,
    especial_premium: IconSparkle,
    especial_premium_natural: IconPlant2,
    alto_premium: IconMichelinStar,
    premium: IconStars,
    nao_especificado: IconAsterisk,
    adulto: IconDog,
    senior: IconHeart,
    filhote: IconBabyBottle,
    mini: IconCircleDashedLetterI,
    pequeno: IconCircleDashedLetterP,
    mini_e_pequeno: IconCircleDashedLetterS,
    medio: IconCircleDashedLetterM,
    medio_e_grande: IconCircleDashedLetterL,
    grande: IconCircleDashedLetterG,
    grande_e_gigante: IconCircleDashedLetterX,
    gigante: IconCircleDashedLetterJ,
    todos_os_portes: IconCircleDashedLetterA,
  } as const satisfies Record<string, TablerIcon>,

  images: {
    default: 'assets/images/filters/default.svg',
    // alpo: 'assets/images/brands/Alpo.webp',
    // biofresh: 'assets/images/brands/Biofresh.webp',
    // bionatural: 'assets/images/brands/Bionatural.webp',
    // bonzo: 'assets/images/brands/Bonzo.webp',
    // dog_chow: 'assets/images/brands/DogChow.webp',
    // excellent: 'assets/images/brands/Excellence.webp',
    // farmina: 'assets/images/brands/Farmina.webp',
    // finotrato: 'assets/images/brands/Finotrato.webp',
    // formula_natural: 'assets/images/brands/formula_natural.webp',
    // gran_plus: 'assets/images/brands/GranPlus.webp',
    // guabi_natural: 'assets/images/brands/Guabi.webp',
    // hills: 'assets/images/brands/Hills.webp',
    // kanina: 'assets/images/brands/Kanina.webp',
    // n_d: 'assets/images/brands/N&D.webp',
    // origens: 'assets/images/brands/origens.webp',
    // premier: 'assets/images/brands/Premier.webp',
    // pro_plan_veterinary_diets: 'assets/images/brands/ProPlan_diet.webp',
    // pro_plan: 'assets/images/brands/ProPlan.webp',
    // quatree: 'assets/images/brands/Quatree.webp',
    // royal_canin: 'assets/images/brands/Royal.webp',
    // special_dog: 'assets/images/brands/Special.webp',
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
