import { Component, computed, input, output } from '@angular/core';
import { TablerIconComponent } from '@tabler/icons-angular';
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
} from '@tabler/icons-angular';

/**
 * Controles de paginação.
 *
 * Inputs:
 *  - page:  página atual (0-indexed)
 *  - size:  itens por página
 *  - total: total de itens
 *
 * Output:
 *  - pageChange: nova página (0-indexed)
 */
@Component({
  selector: 'app-pagination-controls',
  imports: [TablerIconComponent],
  templateUrl: './pagination-controls.html',
})
export class PaginationControls {
  readonly page = input.required<number>();
  readonly size = input.required<number>();
  readonly total = input.required<number>();

  readonly pageChange = output<number>();

  readonly totalPages = computed(() => Math.max(1, Math.ceil(this.total() / this.size())));

  readonly isFirst = computed(() => this.page() === 0);
  readonly isLast = computed(() => this.page() >= this.totalPages() - 1);

  readonly iconFirst = IconChevronsLeft;
  readonly iconPrev = IconChevronLeft;
  readonly iconNext = IconChevronRight;
  readonly iconLast = IconChevronsRight;

  readonly buttons = computed(() => [
    { label: 'Primeira página', icon: this.iconFirst, target: () => 0, disabled: this.isFirst },
    {
      label: 'Página anterior',
      icon: this.iconPrev,
      target: () => this.page() - 1,
      disabled: this.isFirst,
    },
    {
      label: 'Próxima página',
      icon: this.iconNext,
      target: () => this.page() + 1,
      disabled: this.isLast,
    },
    {
      label: 'Última página',
      icon: this.iconLast,
      target: () => this.totalPages() - 1,
      disabled: this.isLast,
    },
  ]);

  goTo(page: number): void {
    if (page < 0 || page >= this.totalPages()) return;
    if (page === this.page()) return;
    this.pageChange.emit(page);
  }
}
