import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { INSTITUTIONAL_LINKS, LEGAL_LINKS } from './app-footer-links';

@Component({
  selector: 'app-footer',
  templateUrl: './app-footer.html',
  styleUrl: './app-footer.css',
  imports: [RouterLink, RouterLinkActive],
})
export class AppFooter {
  readonly institutionalLinks = INSTITUTIONAL_LINKS;
  readonly legalLinks = LEGAL_LINKS;
  readonly currentYear = new Date().getFullYear();
}
