/**
 * Modelo de domínio de preço.
 * Ordenação: menor para o maior (feita no componente via computed).
 */
export interface Price {
  id: number;
  productId: number;
  store: string;
  value: number;
  currency: string;
  collectedAt: Date;
  link: string;
}
