import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AboutPage } from './pages/about-page';
import { ContactPage } from './pages/contact-page';
import { QuotePage } from './pages/quote-page';
import { ProductPage } from './products/product-page';
import { ProductsPage } from './products/products-page';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'productos', component: ProductsPage },
  { path: 'productos/:slug', component: ProductPage },
  { path: 'nosotros', component: AboutPage },
  { path: 'contacto', component: ContactPage },
  { path: 'cotizar', component: QuotePage },
  { path: '**', redirectTo: '' },
];
