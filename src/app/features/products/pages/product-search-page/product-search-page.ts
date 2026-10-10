import { Component, computed, inject } from '@angular/core';
import { FilterPanel } from '@features/products/components/filter-panel/filter-panel';
import { ProductOfferList } from '@features/products/components/product-offer-list/product-offer-list';
import { ProductOfferApi } from '@features/products/services/product-offer-api';
import { FilterState } from '@features/products/services/filter-state';

@Component({
  imports: [FilterPanel, ProductOfferList],
  templateUrl: './product-search-page.html',
})
export class ProductSearchPage {
  private readonly productOfferApi = inject(ProductOfferApi);
  private readonly filterState = inject(FilterState);
  readonly isLoading = this.productOfferApi.isLoading;

  readonly total = computed(() => this.productOfferApi.items().length);
  readonly hasFilters = computed(() => this.filterState.queryString().length > 0);

  clearFilters(): void {
    this.filterState.reset();
  }
}
