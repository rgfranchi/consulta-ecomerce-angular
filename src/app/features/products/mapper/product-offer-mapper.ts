import { ProductOffer } from '@features/products/models/product-offer';
import { ProductOfferDto } from '@features/products/models/product-offer-dto';

/**
 * Converte um ProductOfferDto (formato bruto da API) para ProductOffer (domínio).
 * Função pura — sem side effects, sem dependências.
 */
export function toProductOffer(dto: ProductOfferDto): ProductOffer {
  return {
    id: dto.id,
    platform: dto.platform,
    productId: dto.product_id,
    sellerName: dto.seller_name,
    name: dto.name,
    link: dto.link,
    price: Number(dto.price),
    pricePerUnit: Number(dto.price_per_unit),
    packageSize: Number(dto.package_size),
    packageUnit: dto.package_unit,
    imageUrl: dto.image_url,
    wordSearch: dto.word_search,
    dimensionValue: dto.dimension_value ? Number(dto.dimension_value) : null,
    dimensionUnit: dto.dimension_unit,
    createdAt: new Date(dto.created_at),
    updatedAt: new Date(dto.updated_at),
  };
}
