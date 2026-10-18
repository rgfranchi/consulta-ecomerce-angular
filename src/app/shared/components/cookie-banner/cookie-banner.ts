import {
  afterNextRender,
  Component,
  effect,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CookieConsent } from '@shared/service/cookie-consent';

/**
 * Banner de consentimento de cookies.
 *
 * - Aparece na primeira visita.
 * - Não bloqueia a navegação.
 * - Some ao clicar em "Aceitar".
 * - Persiste a escolha em localStorage.
 */
@Component({
  selector: 'app-cookie-banner',
  templateUrl: './cookie-banner.html',
  imports: [RouterLink],
})
export class CookieBanner {
  private readonly consent = inject(CookieConsent);

  readonly shouldShow = this.consent.shouldShow;

  readonly ready = signal(false);

  constructor() {
    afterNextRender(() => {
      this.ready.set(true);
    });
  }

  accept(): void {
    this.consent.accept();
  }
}
