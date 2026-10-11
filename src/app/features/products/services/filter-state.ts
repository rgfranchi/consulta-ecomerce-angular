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

  private readonly _resetCounter = signal(0);
  readonly resetCounter = this._resetCounter.asReadonly();

  // ─── Paginação ───────────────────────────────────────────
  private readonly _page = signal(0);
  private readonly _size = signal(12);

  readonly page = this._page.asReadonly();
  readonly size = this._size.asReadonly();
  // ─────────────────────────────────────────────────────────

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

    // 4. queryString (todos os níveis + paginação)
    this.queryString = computed(() => {
      const filters = this.buildQuery([...this.keys]);
      const pagination = `page=${this._page()}&size=${this._size()}`;
      return filters ? `${filters}&${pagination}` : pagination;
    });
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
    this._page.set(0);
  }

  reset(): void {
    for (const signal of this.writableSignals.values()) {
      signal.set(null);
    }
    this._page.set(0);
    this._resetCounter.update((n) => n + 1);
  }

  // ─── Paginação ───────────────────────────────────────────

  setPage(page: number): void {
    this._page.set(Math.max(0, page));
  }

  setSize(size: number): void {
    this._size.set(size);
    this._page.set(0);
  }

  nextPage(): void {
    this._page.update((p) => p + 1);
  }

  previousPage(): void {
    this._page.update((p) => Math.max(0, p - 1));
  }

  // ─── Helpers ─────────────────────────────────────────────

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
