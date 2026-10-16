import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'cookie-consent-v1';

type ConsentState = 'unknown' | 'accepted' | 'rejected';

/**
 * Gerencia o consentimento de cookies.
 *
 * - Persiste a escolha em localStorage.
 * - Expõe um signal com o estado atual.
 * - Se o usuário limpar o cache, o banner reaparece.
 */
@Injectable({ providedIn: 'root' })
export class CookieConsent {
  /**
   * Estado do consentimento:
   *  - 'unknown'  — ainda não decidiu (mostrar banner)
   *  - 'accepted' — aceitou (não mostrar)
   *  - 'rejected' — recusou (não mostrar)
   */
  readonly state = signal<ConsentState>(this.readFromStorage());

  /** `true` quando o banner deve aparecer. */
  readonly shouldShow = () => this.state() === 'unknown';

  /** Registra o aceite e persiste em localStorage. */
  accept(): void {
    this.state.set('accepted');
    this.writeToStorage('accepted');
  }

  reject(): void {
    this.state.set('rejected');
    this.writeToStorage('rejected');
  }

  /** Limpa o consentimento (útil para testes). */
  reset(): void {
    this.state.set('unknown');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // falha silenciosa
    }
  }

  // ============================================================
  // Persistência
  // ============================================================

  private readFromStorage(): ConsentState {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      if (value === 'accepted') return 'accepted';
      if (value === 'rejected') return 'rejected';
      return 'unknown';
    } catch {
      return 'unknown';
    }
  }

  private writeToStorage(state: 'accepted' | 'rejected'): void {
    try {
      localStorage.setItem(STORAGE_KEY, state);
    } catch {
      // falha silenciosa
    }
  }
}
