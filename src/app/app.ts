import { Component, effect, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CookieBanner } from '@shared/components/cookie-banner/cookie-banner';
import { CookieConsent } from '@shared/service/cookie-consent';

@Component({
  imports: [RouterOutlet, CookieBanner],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly consent = inject(CookieConsent);
  readonly shouldShow = this.consent.shouldShow;

  constructor() {
    effect(() => {
      console.log('[App] SHOULD_SHOW MUDOU', this.shouldShow());
    });
  }
}
