import { Component, computed, inject } from '@angular/core';
import { FilterPanel } from '@features/products/components/filter-panel/filter-panel';
import { ProductOfferList } from '@features/products/components/product-offer-list/product-offer-list';
import { ProductOfferApi } from '@features/products/services/product-offer-api';
import { FilterState } from '@features/products/services/filter-state';
import { PaginationControls } from '@features/products/components/pagination-controls/pagination-controls';

@Component({
  imports: [FilterPanel, ProductOfferList, PaginationControls],
  templateUrl: './product-search-page.html',
})
export class ProductSearchPage {
  private readonly productOfferApi = inject(ProductOfferApi);
  private readonly filterState = inject(FilterState);
  readonly isLoading = this.productOfferApi.isLoading;

  readonly total = computed(() => this.productOfferApi.pagination().total);
  readonly page = this.filterState.page;
  readonly size = this.filterState.size;
  readonly hasFilters = computed(() => {
    const q = this.filterState.queryString();
    // Considera "tem filtros" se houver algum além de page/size
    return (
      q
        .replace(/page=\d+&?/g, '')
        .replace(/size=\d+&?/g, '')
        .replace(/&$/, '').length > 0
    );
  });
  clearFilters(): void {
    this.filterState.reset();
  }
  onPageChange(page: number): void {
    this.filterState.setPage(page);
  }
  ngOnDestroy(): void {
    // Limpa os filtros ao sair da página
    this.filterState.reset();
  }
}
