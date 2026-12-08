import { NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { FoodItem } from '../../../../core/models/food-item.interface';
import { CartService } from '../../../../core/services/cart.service';
import { FoodImageComponent } from '../../../../shared/food-image/food-image.component';
import { NprPricePipe } from '../../../../shared/npr-price.pipe';

@Component({
  selector: 'kh-food-card',
  standalone: true,
  imports: [NgIf, RouterLink, FoodImageComponent, NprPricePipe],
  template: `
    <article class="food-card">
      <a class="food-card-link" [routerLink]="['/food', food.id]" [attr.aria-label]="'View ' + food.name">
        <kh-food-image class="food-card-image" [src]="food.image" [alt]="food.imageAlt || food.name"></kh-food-image>
        <h3>{{ food.name }}</h3>
      </a>
      <div class="food-card-content">
        <p class="food-description">{{ food.description }}</p>
        <div class="food-labels" *ngIf="food.isVegetarian || !food.isAvailable">
          <span *ngIf="food.isVegetarian" class="diet-label"><i class="pi pi-circle-fill" aria-hidden="true"></i> Vegetarian</span>
          <span *ngIf="!food.isAvailable" class="unavailable-label">Sold out</span>
        </div>
        <div class="food-card-footer">
          <p class="price">
            <strong>{{ unitPrice | nprPrice }}</strong>
            <del *ngIf="unitPrice < food.price">{{ food.price | nprPrice }}</del>
          </p>
          <button type="button" class="add-button" [disabled]="!food.isAvailable"
            [attr.aria-label]="'Add ' + food.name + ' to cart'" (click)="addToCart()">
            <i class="pi pi-plus" aria-hidden="true"></i> Add
          </button>
        </div>
        <span class="visually-hidden" role="status">{{ feedback }}</span>
      </div>
    </article>
  `
})
export class FoodCardComponent {
  @Input() food!: FoodItem;
  feedback = '';

  constructor(private readonly cart: CartService) {}

  get unitPrice(): number {
    return this.cart.getUnitPrice(this.food);
  }

  addToCart(): void {
    if (this.cart.addItem(this.food)) {
      const quantity = this.cart.getCart().find(item => item.foodId === this.food.id)?.quantity;
      this.feedback = quantity + ' × ' + this.food.name + ' in cart.';
    }
  }
}
