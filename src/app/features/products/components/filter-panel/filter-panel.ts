import { Component, computed, effect, inject, signal, Signal, untracked } from '@angular/core';
import { FilterApi } from '@features/products/services/filter-api';
import { FilterState } from '@features/products/services/filter-state';
import { FilterConfigService } from '@features/products/services/filter-config';
import { FilterKey } from '@features/products/models/filter-key';
import { FilterOption } from '@features/products/models/filter-option';
import { FilterOptionButton } from '@features/products/components/filter-option-button/filter-option-button';
import { finalize, Subscription } from 'rxjs';

/**
 * Painel de filtros em cascata.
 *
 * Estado local:
 *  - `options` — Map<nível, opções> carregadas.
 *  - `loading` — níveis em carregamento.
 *
 * Cascata imperativa:
 *  - Ao selecionar um valor em um nível, o próximo nível é buscado.
 *  - Se o próximo nível retornar vazio, o próximo DEPOIS dele é buscado (recursão).
 *  - Um nível só é renderizado se tem opções (length > 0).
 */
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

  /** Opções carregadas por nível. */
  readonly options = signal<Map<FilterKey, FilterOption[]>>(new Map());

  /** Níveis em carregamento no momento. */
  readonly loading = signal<Set<FilterKey>>(new Set());

  /** Chaves na ordem (para achar o "próximo"). */
  private readonly keys = computed(() => this.filters.map((f) => f.key));

  readonly isAnyLoading = computed(() => this.loading().size > 0);

  private pendingRequest?: Subscription;

  // ============================================================
  // Ciclo de vida
  // ============================================================

  constructor() {
    effect(() => {
      const counter = this.filterState.resetCounter();
      if (counter === 0) return;

      untracked(() => {
        this.options.set(new Map());
        void this.loadLevel('brand', '');
      });
    });
  }

  ngOnInit(): void {
    // Carrega o primeiro nível (brand)
    void this.loadLevel('brand', '');
  }

  /**
   * Carrega um nível. Se retornar vazio, pula para o próximo.
   *
   * @param key    Nível a carregar.
   * @param query  Query string aplicada até este nível (exclusive).
   */
  private async loadLevel(key: FilterKey, query: string): Promise<void> {
    this.setLoading(key, true);

    return new Promise((resolve) => {
      this.pendingRequest = this.filterApi
        .getOptions(key, query)
        .pipe(
          finalize(() => {
            this.setLoading(key, false);
            resolve();
          }),
        )
        .subscribe({
          next: (options) => {
            this.setOptions(key, options);

            if (options.length === 0) {
              const next = this.nextKey(key);
              if (next) {
                void this.loadLevel(next, query);
              }
            }
          },
          error: (err) => {
            console.error(`[FilterPanel] erro ao carregar ${key}:`, err);
            this.setOptions(key, []);
          },
        });
    });
  }

  /**
   * Quando o usuário seleciona um valor, recarrega a cascata a partir do
   * PRÓXIMO nível. Os níveis seguintes são limpos pelo FilterState.
   */
  onOptionSelected(key: FilterKey, option: FilterOption): void {
    // Cancela requisição pendente do CLIQUE ANTERIOR (race condition do usuário)
    this.pendingRequest?.unsubscribe();

    const current = this.filterState.selectSignal(key)();
    const nextValue = current === option.id ? null : option.id;

    // Atualiza o estado (limpa os níveis posteriores)
    this.filterState.select(key, nextValue);

    // Limpa as opções dos níveis posteriores
    this.clearOptionsFrom(key);

    // Se desmarcou, não carrega nada
    if (nextValue === null) return;

    // Carrega o próximo nível
    const next = this.nextKey(key);
    if (!next) return;

    const query = this.filterState.queryUntil.get(next)!();
    void this.loadLevel(next, query);
  }

  // ============================================================
  // Helpers
  // ============================================================

  /** Retorna o próximo nível na ordem, ou null. */
  private nextKey(key: FilterKey): FilterKey | null {
    const keys = this.keys();
    const index = keys.indexOf(key);
    if (index < 0 || index >= keys.length - 1) return null;
    return keys[index + 1];
  }

  /** Salva as opções de um nível. */
  private setOptions(key: FilterKey, options: FilterOption[]): void {
    this.options.update((map) => {
      const next = new Map(map);
      next.set(key, options);
      return next;
    });
  }

  /** Limpa as opções de todos os níveis POSTERIORES a `key`. */
  private clearOptionsFrom(key: FilterKey): void {
    const keys = this.keys();
    const index = keys.indexOf(key);
    if (index < 0) return;

    this.options.update((map) => {
      const next = new Map(map);
      for (let i = index + 1; i < keys.length; i++) {
        next.delete(keys[i]);
      }
      return next;
    });
  }

  /** Marca/desmarca um nível como carregando. */
  private setLoading(key: FilterKey, value: boolean): void {
    this.loading.update((set) => {
      const next = new Set(set);
      if (value) next.add(key);
      else next.delete(key);
      return next;
    });
  }

  /** Se um nível deve ser renderizado. */
  isVisible(key: FilterKey): boolean {
    return (this.options().get(key)?.length ?? 0) > 0;
  }

  /** Opções de um nível, ou array vazio. */
  optionsOf(key: FilterKey): FilterOption[] {
    return this.options().get(key) ?? [];
  }

  /** Se um nível está carregando. */
  isLoading(key: FilterKey): boolean {
    return this.loading().has(key);
  }

  /** Seleção atual de um nível. */
  selectionOf(key: FilterKey): string | null {
    return this.filterState.selectSignal(key)();
  }
}
