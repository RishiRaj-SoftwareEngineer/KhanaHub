import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CartItem } from '../../core/models/cart-item.interface';
import { CartService } from '../../core/services/cart.service';
import { FoodImageComponent } from '../../shared/food-image/food-image.component';
import { NprPricePipe } from '../../shared/npr-price.pipe';
import { OrderTotalsComponent } from '../../shared/order-totals/order-totals.component';

@Component({
  selector: 'kh-cart',
  standalone: true,
  imports: [AsyncPipe, NgIf, NgFor, RouterLink, FoodImageComponent, NprPricePipe, OrderTotalsComponent],
  templateUrl: './cart.component.html'
})
export class CartComponent {
  constructor(readonly cart: CartService) {}

  changeQuantity(item: CartItem, quantity: number): void {
    if (quantity < 1) {
      this.cart.removeItem(item.foodId);
      return;
    }
    this.cart.updateQuantity(item.foodId, quantity);
  }

  trackItem(_index: number, item: CartItem): string {
    return item.id;
  }
}
