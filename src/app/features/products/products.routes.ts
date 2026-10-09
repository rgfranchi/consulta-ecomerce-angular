import { Routes } from '@angular/router';

export const PRODUCTS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@features/products/components/product-offer-list/product-offer-list').then(
        (m) => m.ProductList,
      ),
  },
];
