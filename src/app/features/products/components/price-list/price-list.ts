import { Component, computed, inject, input } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { PriceApi } from '@features/products/services/price-api';
import { IconExternalLink, TablerIconComponent } from '@tabler/icons-angular';

@Component({
  selector: 'app-price-list',
  imports: [CurrencyPipe, DatePipe, TablerIconComponent],
  templateUrl: './price-list.html',
})
export class PriceList {
  readonly productId = input.required<string>();

  private readonly priceApi = inject(PriceApi);
  readonly iconExternalLink = IconExternalLink;
  /**
   * Lista de preços ordenada do menor para o maior.
   * computed() recalcula automaticamente quando productId muda.
   * Spread antes do sort evita mutar o array original.
   */
  readonly prices = computed(() =>
    [...this.priceApi.getPrices(this.productId())].sort((a, b) => a.value - b.value),
  );
}
