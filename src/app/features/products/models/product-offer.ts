/**
 * Modelo de domínio de uma OFERTA de produto.
 * Uma oferta = uma linha da tabela = uma combinação (plataforma, produto, vendedor).
 *
 * Agrupamento por `wordSearch` é responsabilidade do backend (futuro).
 */
export interface ProductOffer {
  id: string;
  platform: string;
  productId: string;
  sellerName: string;
  name: string;
  link: string;
  price: number;
  pricePerUnit: number;
  packageSize: number;
  packageUnit: string;
  imageUrl: string | null;
  wordSearch: string | null;
  dimensionValue: number | null;
  dimensionUnit: string | null;
  createdAt: Date;
  updatedAt: Date;
}
