/**
 * Espelha EXATAMENTE o JSON retornado pela API.
 * NÃO use este tipo fora da camada de API (mappers/services).
 *
 * Observações:
 * - Campos numéricos vêm como string (PostgreSQL NUMERIC → JSON).
 * - O campo `raw` é ignorado intencionalmente (payload de auditoria, não de UI).
 */
export interface ProductOfferDto {
  id: string;
  platform: string;
  product_id: string;
  seller_name: string;
  name: string;
  link: string;
  price: string;
  price_per_unit: string;
  package_size: string;
  package_unit: string;
  image_url: string | null;
  word_search: string | null;
  dimension_value: string | null;
  dimension_unit: string | null;
  created_at: string;
  updated_at: string;
}
