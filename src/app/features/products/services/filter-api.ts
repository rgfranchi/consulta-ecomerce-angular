import { Injectable, inject } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { Api } from '@core/services/api';
import { FilterKey } from '@features/products/models/filter-key';
import { FilterOption } from '@features/products/models/filter-option';

/**
 * Acesso à API de filtros em cascata.
 * Cada nível é independente; a query string é montada a partir das
 * seleções atuais do FilterState.
 */
@Injectable({ providedIn: 'root' })
export class FilterApi {
  private readonly api = inject(Api);
  private readonly basePath = '/api/v0/filter_product';

  /**
   * Retorna um httpResource reativo para o nível informado.
   * O parâmetro `queryProvider` é uma função que devolve a query string
   * atual (ex: "brand=premier&category=racao-seca") — quando ela muda,
   * o resource refaz a requisição automaticamente.
   */
  levelResource(level: FilterKey, queryProvider: () => string | undefined) {
    return httpResource<FilterOption[]>(
      () => {
        const query = queryProvider();
        if (query === undefined) return undefined; // ← idle: nenhuma request é feita
        const params = new URLSearchParams(query);
        params.set('field', level);
        return `${this.api.url(`${this.basePath}`)}?${params.toString()}`;
      },
      {
        parse: (raw: unknown) => {
          console.log('raw', raw);

          const rows = raw as Record<string, string>[];
          return rows.map((row) => ({
            id: row[level],
            label: row[level],
            enabled: true,
          }));
        },
      },
    );
  }
}
