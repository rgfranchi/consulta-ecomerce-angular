import { Directive, ElementRef, HostListener, inject, input } from '@angular/core';

@Directive({
  selector: 'img[appImgFallback]',
  standalone: true,
})
export class ImgFallbackDirective {
  private readonly el = inject<ElementRef<HTMLImageElement>>(ElementRef);

  readonly appImgFallback = input<string>('');

  private readonly DEFAULT_FALLBACK = 'assets/images/default.svg';

  @HostListener('error')
  onError(): void {
    const img = this.el.nativeElement;
    const fallback = this.appImgFallback() || this.DEFAULT_FALLBACK;
    const currentSrc = img.getAttribute('src') ?? '';

    // Guard: só troca se a src atual NÃO for o fallback
    if (currentSrc === fallback) return;

    img.src = fallback;
  }
}
