import { FilterKey } from '@features/products/models/filter-key';
import { FilterOption } from '@features/products/models/filter-option';

/**
 * Um nível completo de filtro — ex: "Marca" com suas opções.
 * O backend devolve um FilterLevel por endpoint de cascata.
 */
export interface FilterLevel {
  key: FilterKey;
  label: string;
  options: FilterOption[];
}
