import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '@shared/service/seo';

@Component({
  templateUrl: './sobre-page.html',
  styleUrl: './sobre-page.css',
  imports: [RouterLink],
})
export class SobrePage {
  constructor() {
    inject(SeoService).set({
      title: 'Sobre o Fareja Precinho — Como funciona',
      description: 'Entenda como o Fareja Precinho compara preços de ração por quilo.',
    });
  }
}
