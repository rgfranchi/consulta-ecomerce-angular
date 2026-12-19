import { Component, computed, input } from '@angular/core';

/** Paleta saturada estilo Gmail (contraste garantido com texto branco). */
const PALETTE = [
  '#1A73E8', // azul Google
  '#188038', // verde Google
  '#D93025', // vermelho Google
  '#E37400', // laranja Google
  '#8430CE', // roxo Google
  '#007B83', // teal
  '#3949AB', // índigo
  '#C2185B', // magenta
  '#5D4037', // marrom
  '#00897B', // verde-azulado
] as const;

type Size = 'sm' | 'md' | 'lg';

const SIZE_CLASSES: Record<Size, string> = {
  sm: 'w-9 h-9 text-sm',
  md: 'w-12 h-12 text-lg',
  lg: 'w-16 h-16 text-xl',
};

@Component({
  selector: 'app-initials-avatar',
  templateUrl: './initials-avatar.html',
  styleUrl: './initials-avatar.css',
})
export class InitialsAvatar {
  readonly text = input.required<string>();
  readonly size = input<Size>('md');

  /** Até 2 iniciais, primeira letra maiúscula. */
  readonly initials = computed(() => {
    const label = this.text()?.trim() ?? '';
    if (!label) return '?';
    const parts = label.split(/\s+/).filter(Boolean).slice(0, 2);
    return parts.map((p) => p[0]?.toUpperCase() ?? '').join('') || '?';
  });

  /** Cor determinística (mesmo texto → mesma cor). */
  readonly color = computed(() => {
    const label = this.text() ?? '';
    let hash = 0;
    for (let i = 0; i < label.length; i++) {
      hash = (hash * 31 + label.charCodeAt(i)) >>> 0;
    }
    return PALETTE[hash % PALETTE.length];
  });

  readonly sizeClass = computed(() => SIZE_CLASSES[this.size()]);
}
