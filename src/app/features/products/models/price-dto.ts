/**
 * Espelha EXATAMENTE o JSON que a API de preços vai retornar.
 * Por enquanto, gerado por mock no PriceApi.
 */
export interface PriceDto {
  id: number;
  produto_id: number;
  loja: string;
  valor: number;
  moeda: string;
  data_coleta: number; // unix seconds
  link: string;
}
