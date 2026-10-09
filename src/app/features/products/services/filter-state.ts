import { Injectable, signal, computed, Signal, WritableSignal, inject } from '@angular/core';
import { FilterKey } from '@features/products/models/filter-key';
import { FilterConfigService } from '@features/products/services/filter-config';

@Injectable({ providedIn: 'root' })
export class FilterState {
  private readonly config = inject(FilterConfigService);

  /** Chaves na ordem da cascata. Definida uma vez no construtor. */
  private readonly keys: readonly FilterKey[];

  private readonly writableSignals = new Map<FilterKey, WritableSignal<string | null>>();
  readonly signals = new Map<FilterKey, Signal<string | null>>();
  readonly queryUntil = new Map<FilterKey, Signal<string>>();
  readonly queryString: Signal<string>;

  constructor() {
    // 1. Ordem das chaves (fonte única: filters.json)
    this.keys = this.config.filters.map((f) => f.key);

    // 2. Cria signals
    for (const key of this.keys) {
      this.writableSignals.set(key, signal<string | null>(null));
      this.signals.set(key, this.writableSignals.get(key)!.asReadonly());
    }

    // 3. queryUntil (cada nível considera apenas os anteriores)
    const accumulated: FilterKey[] = [];
    for (const key of this.keys) {
      const keysUpTo = [...accumulated];
      this.queryUntil.set(
        key,
        computed(() => this.buildQuery(keysUpTo)),
      );
      accumulated.push(key);
    }

    // 4. queryString (todos os níveis)
    this.queryString = computed(() => this.buildQuery([...this.keys]));
  }

  selectSignal(key: FilterKey): Signal<string | null> {
    return this.signals.get(key)!;
  }

  get(key: FilterKey): string | null {
    return this.signals.get(key)!();
  }

  select(key: FilterKey, value: string | null): void {
    this.writableSignals.get(key)!.set(value);

    const index = this.keys.indexOf(key);
    for (let i = index + 1; i < this.keys.length; i++) {
      this.writableSignals.get(this.keys[i])!.set(null);
    }
  }

  reset(): void {
    for (const signal of this.writableSignals.values()) {
      signal.set(null);
    }
  }

  private buildQuery(keys: FilterKey[]): string {
    return keys
      .map((key) => {
        const value = this.writableSignals.get(key)!();
        return value !== null && value !== 'todas' ? `${key}=${encodeURIComponent(value)}` : null;
      })
      .filter((v): v is string => v !== null)
      .join('&');
  }
}
