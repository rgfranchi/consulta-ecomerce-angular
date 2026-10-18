import { Component, computed, inject, input, output } from '@angular/core';
import { FilterOption } from '@features/products/models/filter-option';
import { FilterKey } from '@features/products/models/filter-key';
import { FilterConfigService } from '@features/products/services/filter-config';
import { HumanizePipe } from '@shared/pipes/humanize.pipe';
import { TablerIconComponent } from '@tabler/icons-angular';

@Component({
  selector: 'app-filter-option-button',
  imports: [HumanizePipe, TablerIconComponent],
  templateUrl: './filter-option-button.html',
})
export class FilterOptionButton {
  readonly buttonClasses = computed(() => {
    const base =
      'inline-flex items-center justify-center transition-all cursor-pointer active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-50 disabled:cursor-not-allowed';

    if (this.definition().type === 'image') {
      // Sem padding (p-1 removido), com gap para afastar a imagem do texto
      return `${base} gap-2 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-100`;
    }

    return `${base} gap-2 px-3 py-2 rounded-lg border text-sm bg-white border-neutral-300 text-neutral-900 hover:border-primary hover:bg-neutral-50`;
  });

  private readonly config = inject(FilterConfigService);

  readonly level = input.required<FilterKey>();
  readonly option = input.required<FilterOption>();
  readonly selected = input<boolean>(false);

  readonly selectedChange = output<FilterOption>();

  readonly definition = computed(() => this.config.getDefinition(this.level()));
  readonly showLabel = computed(() => this.config.isShowLabel(this.level()));
  readonly imagePath = computed(() => this.config.getImage(this.option().id));
  readonly iconComponent = computed(() => this.config.getIcon(this.option().id));

  readonly disabled = input<boolean>(false);

  onClick(): void {
    if (this.disabled() || !this.option().enabled) return;
    this.selectedChange.emit(this.option());
  }
}
