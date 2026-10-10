import { Routes } from '@angular/router';

export const PRODUCTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@features/products/pages/product-search-page/product-search-page').then(
        (m) => m.ProductSearchPage,
      ),
  },
];
