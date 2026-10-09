import { Component, computed, inject, Signal } from '@angular/core';
import { FilterApi } from '@features/products/services/filter-api';
import { FilterState } from '@features/products/services/filter-state';
import { FilterConfigService } from '@features/products/services/filter-config';
import { FilterKey } from '@features/products/models/filter-key';
import { FilterOption } from '@features/products/models/filter-option';
import { FilterOptionButton } from '@features/products/components/filter-option-button/filter-option-button';

@Component({
  selector: 'app-filter-panel',
  imports: [FilterOptionButton],
  templateUrl: './filter-panel.html',
})
export class FilterPanel {
  private readonly filterApi = inject(FilterApi);
  private readonly filterState = inject(FilterState);
  private readonly config = inject(FilterConfigService);

  readonly filters = this.config.filters;

  readonly visibility = new Map<FilterKey, Signal<boolean>>();
  readonly resources = new Map<FilterKey, ReturnType<FilterApi['levelResource']>>();
  readonly options = new Map<FilterKey, Signal<FilterOption[]>>();
  readonly selection = new Map<FilterKey, Signal<string | null>>();

  constructor() {
    this.filters.forEach((filter, index) => {
      const key = filter.key;
      const prevKey = index > 0 ? this.filters[index - 1].key : null;

      this.visibility.set(
        key,
        computed(() => {
          if (prevKey === null) return true;
          const prevValue = this.filterState.selectSignal(prevKey)();
          return prevValue !== null && prevValue !== 'todas';
        }),
      );

      this.resources.set(
        key,
        this.filterApi.levelResource(key, () => {
          const visible = this.visibility.get(key)!();
          if (!visible) return undefined;
          return this.filterState.queryUntil.get(key)!();
        }),
      );

      this.options.set(
        key,
        computed(() => this.resources.get(key)!.value() ?? []),
      );

      this.selection.set(key, this.filterState.selectSignal(key));
    });
  }

  onOptionSelected(key: FilterKey, option: FilterOption): void {
    const current = this.filterState.selectSignal(key)();
    const nextValue = current === option.id ? null : option.id;
    this.filterState.select(key, nextValue);
  }
}
