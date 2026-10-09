import { Pipe } from '@angular/core';
import dict from '@config/i18n/humanize-pt-br.json';

const HUMANIZE_PT_BR = dict as Record<string, string>;

/**
 * Normaliza textos de UI.
 *  1. Se a chave existir em `humanize-pt-br.json` → retorna o valor.
 *  2. Senão → capitaliza cada palavra (separada por '-', '_' ou espaço).
 *  3. Texto vazio/null/undefined → ''.
 */
@Pipe({ name: 'humanize', standalone: true })
export class HumanizePipe {
  transform(text: string | null | undefined): string {
    if (!text) return '';
    const dictValue = HUMANIZE_PT_BR[text];
    if (dictValue) return dictValue;
    return this.humanize(text);
  }

  private humanize(text: string): string {
    return text
      .split(/[-_\s]+/) // separa por -, _, espaço
      .map((word) => this.capitalize(word))
      .join(' ');
  }

  private capitalize(word: string): string {
    if (!word) return word;
    return word.charAt(0).toUpperCase() + word.slice(1);
  }
}
