import { Component, computed, input } from '@angular/core';
import { normalizeKey } from '@shared/utils/normalize-key';

/** Base fixa — imagens só podem morar dentro de `assets/images/`. */
const IMAGES_BASE = 'assets/images';

@Component({
  selector: 'app-image-key',
  templateUrl: './image-key.html',
  styleUrl: './image-key.css',
})
export class ImageKey {
  /** Valor bruto (ex: "shopee", "amazon", "premier"). */
  readonly key = input.required<string>();

  /** Grupo dentro de `assets/images/` (ex: "platforms", "brands"). */
  readonly group = input.required<string>();

  /** Extensão do arquivo (sem ponto). Default: "webp". */
  readonly extension = input<string>('webp');

  /** Chave normalizada — é o nome do arquivo (sem extensão). */
  readonly normalizedKey = computed(() => normalizeKey(this.key()));

  /** URL final: `assets/images/<group>/<chave>.<ext>`. */
  readonly imagePath = computed(() => {
    const group = this.group().replace(/^\/+|\/+$/g, '');
    return `${IMAGES_BASE}/${group}/${this.normalizedKey()}.${this.extension()}`;
  });

  /** Nome do arquivo (para `alt`/`title`/debug). */
  readonly imageName = computed(() => `${this.normalizedKey()}.${this.extension()}`);
}
