import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ProductOfferApi } from '@features/products/services/product-offer-api';
import { PriceList } from '../price-list/price-list';
import { ImgFallbackDirective } from '@shared/directives/img-fallback.directive';

@Component({
  selector: 'app-product-offer-list',
  imports: [CurrencyPipe, PriceList, ImgFallbackDirective],
  templateUrl: './product-offer-list.html',
})
export class ProductOfferList {
  private readonly productOfferApi = inject(ProductOfferApi);

  readonly offers = this.productOfferApi.items;
  readonly isLoading = this.productOfferApi.isLoading;
  readonly error = this.productOfferApi.error;

  /** ID do produto expandido. null = nenhum. */
  readonly expandedId = signal<string | null>(null);

  toggle(offerId: string): void {
    this.expandedId.update((current) => (current === offerId ? null : offerId));
  }
}
