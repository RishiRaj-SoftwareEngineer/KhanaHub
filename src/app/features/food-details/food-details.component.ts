import { NgFor, NgIf } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { FoodItem } from '../../core/models/food-item.interface';
import { CategoryRepository } from '../../core/services/category.repository';
import { CartService } from '../../core/services/cart.service';
import { FoodService } from '../../core/services/food.service';
import { FoodImageComponent } from '../../shared/food-image/food-image.component';
import { NprPricePipe } from '../../shared/npr-price.pipe';

@Component({
  selector: 'kh-food-details',
  standalone: true,
  imports: [NgIf, NgFor, RouterLink, FoodImageComponent, NprPricePipe],
  templateUrl: './food-details.component.html'
})
export class FoodDetailsComponent implements OnDestroy {
  food: FoodItem | undefined;
  categoryName = '';
  quantity = 1;

  private readonly dish = this.route.paramMap.subscribe(params => {
    this.food = this.foodService.getFoodById(params.get('id') ?? '');
    this.categoryName = this.categoryRepository.getById(this.food?.categoryId ?? '')?.name ?? 'Menu';
    this.quantity = 1;
  });

  constructor(
    private readonly route: ActivatedRoute,
    private readonly foodService: FoodService,
    private readonly categoryRepository: CategoryRepository,
    private readonly cart: CartService,
    private readonly router: Router
  ) {}

  ngOnDestroy(): void {
    this.dish.unsubscribe();
  }

  get unitPrice(): number {
    return this.food ? this.cart.getUnitPrice(this.food) : 0;
  }

  decreaseQuantity(): void {
    this.quantity = Math.max(1, this.quantity - 1);
  }

  addToCart(): void {
    if (this.food && this.cart.addItem(this.food, this.quantity)) {
      void this.router.navigate(['/cart']);
    }
  }
}
