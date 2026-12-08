import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './features/home/home.component';
import { NotFoundComponent } from './features/not-found/not-found.component';

const loadMenu = () => import('./features/menu/menu.component').then(module => module.MenuComponent);
const routes: Routes = [
  { path: '', component: HomeComponent, title: 'KhanaHub', pathMatch: 'full' },
  { path: 'menu', loadComponent: loadMenu, title: 'Menu · KhanaHub' },
  { path: 'menu/:category', loadComponent: loadMenu, title: 'Menu · KhanaHub' },
  {
    path: 'food/:id',
    loadComponent: () => import('./features/food-details/food-details.component').then(module => module.FoodDetailsComponent),
    title: 'Dish details · KhanaHub'
  },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart.component').then(module => module.CartComponent),
    title: 'Cart · KhanaHub'
  },
  {
    path: 'checkout',
    loadComponent: () => import('./features/checkout/checkout.component').then(module => module.CheckoutComponent),
    title: 'Checkout · KhanaHub'
  },
  {
    path: 'order-confirmation/:id',
    loadComponent: () => import('./features/order-confirmation/order-confirmation.component').then(module => module.OrderConfirmationComponent),
    title: 'Order confirmation · KhanaHub'
  },
  { path: 'order-success/:id', redirectTo: '/order-confirmation/:id' },
  { path: 'not-found', component: NotFoundComponent, title: 'Page not found · KhanaHub' },
  { path: '**', redirectTo: '/not-found' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
