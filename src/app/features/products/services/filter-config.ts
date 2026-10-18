import { Injectable } from '@angular/core';
import { FILTERS_CONFIG } from '@config/filters';
import {
  FilterDefinition,
  FilterIconKey,
  FilterImageKey,
  FilterKey,
} from '@features/products/models/filter-key';
import { normalizeKey } from '@shared/utils/normalize-key';
import { type TablerIcon } from '@tabler/icons-angular';

/**
 * Lê `config/filters.json` e expõe os dados tipados + resolução de mídia.
 *
 * Zero dados hardcoded — tudo vem do JSON.
 *
 * Responsabilidades:
 *  1. Expor os filtros (ordem preservada do JSON).
 *  2. Resolver ícone/imagem por valor, com fallback para `default`.
 *  3. Consultar `showLabel` (default: true).
 */
@Injectable({ providedIn: 'root' })
export class FilterConfigService {
  readonly filters: readonly FilterDefinition[] = FILTERS_CONFIG.filters;

  private readonly icons = FILTERS_CONFIG.icons;
  private readonly images = FILTERS_CONFIG.images;

  private readonly byKey = new Map<FilterKey, FilterDefinition>(
    this.filters.map((f) => [f.key, f]),
  );

  /** Retorna a definição de um nível. */
  getDefinition(key: FilterKey): FilterDefinition {
    const def = this.byKey.get(key);
    if (!def) {
      throw new Error(`[FilterConfig] Filtro não configurado: ${key}`);
    }
    return def;
  }

  /** Se o label deve ser exibido. Default: true. */
  isShowLabel(key: FilterKey): boolean {
    return (
      ('showLabel' in this.getDefinition(key) ? this.getDefinition(key).showLabel : undefined) ??
      true
    );
  }

  /**
   * Resolve o ícone para um valor de domínio.
   *
   * Aceita `string` porque o valor vem do backend (dado externo).
   * O cast interno é seguro: o `?? default` cobre valores desconhecidos.
   */
  getIcon(value: string): TablerIcon {
    const key = normalizeKey(value);
    return this.icons[key as FilterIconKey] ?? this.icons.default;
  }

  /** URL da imagem para um valor. Fallback: `images.default`. */
  getImage(value: string): string {
    const key = normalizeKey(value);
    return this.images[key as FilterImageKey] ?? this.images.default;
  }
}
