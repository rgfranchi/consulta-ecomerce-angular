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
    const base = [
      'inline-flex items-center gap-2',
      'px-3 py-2 rounded-lg',
      'border text-sm',
      'cursor-pointer transition-colors',
      'disabled:opacity-50 disabled:cursor-not-allowed',
    ].join(' ');

    if (this.selected()) {
      return `${base} bg-primary border-primary text-white hover:bg-primary-dark`;
    }

    return `${base} bg-white border-neutral-300 text-neutral-900 hover:border-primary hover:bg-neutral-50`;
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
    if (!this.option().enabled || !this.option().enabled) return;
    this.selectedChange.emit(this.option());
  }
}
