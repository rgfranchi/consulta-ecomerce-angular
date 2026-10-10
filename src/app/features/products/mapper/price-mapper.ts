import { Price } from '@features/products/models/price';
import { PriceDto } from '@features/products/models/price-dto';

/**
 * Converte PriceDto (API) em Price (domínio).
 */
export function toPrice(dto: PriceDto): Price {
  return {
    id: dto.id,
    productId: dto.produto_id,
    store: dto.loja,
    value: dto.valor,
    currency: dto.moeda,
    collectedAt: new Date(dto.data_coleta * 1000),
    link: dto.link,
  };
}
