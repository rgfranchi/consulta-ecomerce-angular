import { Injectable, inject } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { Api } from '@core/services/api';
import { FilterKey } from '@features/products/models/filter-key';
import { FilterOption } from '@features/products/models/filter-option';
import { Observable } from 'rxjs';
import { map } from 'rxjs';
import { normalizeKey } from '@shared/utils/normalize-key';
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
   * Busca as opções de um nível.
   *
   * @param key    Nível (brand, category, phase, ...)
   * @param query  Query string com os filtros já aplicados (ex: "brand=premier")
   */
  getOptions(key: FilterKey, query: string): Observable<FilterOption[]> {
    const params = new URLSearchParams(query);
    params.set('field', key);

    const path = `${this.basePath}?${params.toString()}`;

    return this.api.get<Record<string, string>[]>(path).pipe(
      map((rows) =>
        rows.map((row) => {
          const raw = row[key];
          return {
            id: raw, // chave canônica (para imagem/seleção)
            alt: raw, // texto legível (acessibilidade)
            title: raw, // tooltip (palavra buscada)
            enabled: true,
          };
        }),
      ),
    );
  }
}
