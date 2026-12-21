import { Component, inject } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { ProductOfferApi } from '@features/products/services/product-offer-api';
import { ImgFallbackDirective } from '@shared/directives/img-fallback.directive';
import { ImageKey } from '@shared/components/image-key/image-key';

@Component({
  selector: 'app-product-offer-list',
  imports: [CurrencyPipe, DecimalPipe, ImgFallbackDirective, ImageKey],
  templateUrl: './product-offer-list.html',
})
export class ProductOfferList {
  private readonly productOfferApi = inject(ProductOfferApi);

  readonly offers = this.productOfferApi.items;
  readonly isLoading = this.productOfferApi.isLoading;
  readonly error = this.productOfferApi.error;
}
