import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CookieBanner } from '@shared/components/cookie-banner/cookie-banner';
import { CookieConsent } from '@shared/service/cookie-consent';
import { filter } from 'rxjs';
import { AppFooter } from '@shared/components/app-footer/app-footer';

/** Links do menu. Fonte única de verdade. */
const NAV_ITEMS = [
  { label: 'Produtos', path: '/products' },
  { label: 'Privacidade', path: '/politica-de-privacidade' },
] as const;

@Component({
  imports: [RouterOutlet, CookieBanner, AppFooter],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private readonly consent = inject(CookieConsent);
  private readonly router = inject(Router);

  readonly shouldShow = this.consent.shouldShow;

  /** Controla o menu mobile (aberto/fechado). */
  readonly menuOpen = signal(false);

  /** Lista de links exposta para o template. */
  readonly navItems = NAV_ITEMS;

  /** Rota ativa (como signal). */
  private readonly currentUrl = toSignal<NavigationEnd | null>(
    this.router.events.pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd)),
    { initialValue: null },
  );

  /** Label do item ativo, derivado de NAV_ITEMS. */
  readonly currentPageName = computed(() => {
    const url = this.currentUrl()?.urlAfterRedirects ?? this.router.url;
    const match = NAV_ITEMS.find((item) => url.startsWith(item.path));
    return match?.label ?? '';
  });

  // constructor() {
  //   effect(() => {
  //     console.log('[App] SHOULD_SHOW MUDOU', this.shouldShow());
  //   });
  // }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
