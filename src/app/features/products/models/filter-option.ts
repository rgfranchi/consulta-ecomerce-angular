/**
 * Uma opção de filtro — ex: "Royal Canin", "Filhote", "Todas".
 * O `enabled` permite que o backend desabilite opções que não se aplicam
 * à seleção atual (cascata flexível).
 */
export interface FilterOption {
  id: string;
  label: string;
  enabled: boolean;
}
