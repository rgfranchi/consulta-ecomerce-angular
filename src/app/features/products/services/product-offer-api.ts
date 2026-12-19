import { Injectable, computed, inject } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { ProductOfferDto } from '@features/products/models/product-offer-dto';
import { ProductOffer } from '@features/products/models/product-offer';

import { Api } from '@core/services/api';
import { toProductOffer } from '../mapper/product-offer-mapper';
import { FilterState } from './filter-state';
import { Page } from '@core/models/page';

@Injectable({ providedIn: 'root' })
/**
 * Service that handles API communication for products.
 * Singleton service provided at the root level.
 */
export class ProductOfferApi {
  /**
   * The API service configuration used to make HTTP requests.
   */
  private readonly api = inject(Api);
  private readonly filterState = inject(FilterState);
  /**
   * The base path for product offers endpoint.
   */
  private readonly path = '/api/v0/products_page';

  /**
   * Resource for fetching product offers.
   * Uses the configured API and maps DTOs to ProductOffer objects.
   */
  private readonly resource = httpResource<Page<ProductOffer>>(
    () => {
      const query = this.filterState.queryString();

      const hasFilter =
        query
          .replace(/page=\d+&?/g, '')
          .replace(/size=\d+&?/g, '')
          .replace(/&$/, '').length > 0;

      if (!hasFilter) {
        return undefined; // Não faz a requisição
      }

      const url = query ? `${this.api.url(this.path)}?${query}` : this.api.url(this.path);
      return url;
    },
    {
      parse: (raw: unknown) => {
        const pageDto = raw as Page<ProductOfferDto>;
        return {
          ...pageDto,
          items: pageDto.items.map(toProductOffer),
        };
      },
    },
  );

  // Expõe o que o componente precisa
  readonly items = computed(() => this.resource.value()?.items ?? []);
  readonly pagination = computed(() => {
    const page = this.resource.value();
    return page
      ? { page: page.page, size: page.size, total: page.total }
      : { page: 0, size: 0, total: 0 };
  });
  readonly isLoading = this.resource.isLoading;
  readonly error = this.resource.error;
}
