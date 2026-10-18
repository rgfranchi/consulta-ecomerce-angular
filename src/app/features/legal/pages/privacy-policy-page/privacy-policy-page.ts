import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Página estática de Política de Privacidade.
 *
 * Conformidade:
 * - LGPD (Lei nº 13.709/2018)
 * - Marco Civil da Internet (Lei nº 12.965/2014)
 *
 * Esta página descreve como o site lida com dados e cookies.
 */
@Component({
  templateUrl: './privacy-policy-page.html',
  imports: [RouterLink],
})
export class PrivacyPolicyPage {}
