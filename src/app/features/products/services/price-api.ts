import { Injectable } from '@angular/core';
import { Price } from '@features/products/models/price';
import { PriceDto } from '@features/products/models/price-dto';
import { toPrice } from '@features/products/mapper/price-mapper';

/**
 * Acesso à API de preços.
 *
 * MOCK ATUAL: gera preços determinísticos a partir do UUID do produto.
 * TODO: substituir por httpResource quando o backend real existir.
 */
@Injectable({ providedIn: 'root' })
export class PriceApi {
  private readonly stores = ['Shoppe', 'Amazon', 'Mercado Livre', 'Petlove', 'Cobasi', 'Petz'];

  getPrices(productId: string): Price[] {
    // Seed numérico determinístico a partir do UUID
    const seed = productId.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);

    const base = 50 + (seed % 10) * 15;

    const dtos: PriceDto[] = this.stores.map((store, index) => ({
      id: seed * 100 + index,
      produto_id: seed,
      loja: store,
      valor: Number((base + index * 7.5 + (seed % 3) * 2).toFixed(2)),
      moeda: 'BRL',
      data_coleta: Math.floor(Date.now() / 1000),
      link: `https://www.${store.toLowerCase().replace(/\s/g, '')}.com.br/produto/${productId}`,
    }));

    return dtos.map(toPrice);
  }
}
