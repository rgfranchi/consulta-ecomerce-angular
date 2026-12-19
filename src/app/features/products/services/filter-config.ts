import { Injectable } from '@angular/core';
import { FILTERS_CONFIG } from '@config/filters';
import { FilterDefinition, FilterIconKey, FilterKey } from '@features/products/models/filter-key';
import { normalizeKey } from '@shared/utils/normalize-key';
import { type TablerIcon } from '@tabler/icons-angular';

const BRANDS_IMAGE_BASE = 'assets/images/brands';

@Injectable({ providedIn: 'root' })
export class FilterConfigService {
  readonly filters: readonly FilterDefinition[] = FILTERS_CONFIG.filters;

  private readonly icons = FILTERS_CONFIG.icons;

  private readonly byKey = new Map<FilterKey, FilterDefinition>(
    this.filters.map((f) => [f.key, f]),
  );

  getDefinition(key: FilterKey): FilterDefinition {
    const def = this.byKey.get(key);
    if (!def) {
      throw new Error(`[FilterConfig] Filtro não configurado: ${key}`);
    }
    return def;
  }

  isShowLabel(key: FilterKey): boolean {
    return (
      ('showLabel' in this.getDefinition(key) ? this.getDefinition(key).showLabel : undefined) ??
      true
    );
  }

  getIcon(value: string): TablerIcon {
    const key = normalizeKey(value);
    return this.icons[key as FilterIconKey] ?? this.icons.default;
  }

  /**
   * URL da imagem: `assets/images/brands/<chaveNormalizada>.webp`.
   * Sem mapa, sem default — quem decide se existe é o navegador (load/error).
   */
  getImage(value: string): string {
    const key = normalizeKey(value);
    return `${BRANDS_IMAGE_BASE}/${key}.webp`;
  }

  /** Só o nome do arquivo (para `alt`/`title`). */
  getImageName(value: string): string {
    return `${normalizeKey(value)}.webp`;
  }
}
