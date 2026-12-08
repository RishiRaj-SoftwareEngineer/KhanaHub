import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { CategoryRepository } from '../../core/services/category.repository';
import { FoodService } from '../../core/services/food.service';
import { FoodImageComponent } from '../../shared/food-image/food-image.component';
import { FoodCardComponent } from '../menu/components/food-card/food-card.component';
import { SearchBarComponent } from '../menu/components/search-bar/search-bar.component';
import { CategoryCardComponent } from './components/category-card/category-card.component';

@Component({
  selector: 'kh-home',
  standalone: true,
  imports: [NgFor, NgIf, RouterLink, CategoryCardComponent, FoodCardComponent, FoodImageComponent, SearchBarComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  readonly categories = this.categoryRepository.getActive();
  readonly featuredFoods = this.foodService.getFeaturedFoods();
  readonly heroDish = this.featuredFoods[0];

  constructor(
    private readonly categoryRepository: CategoryRepository,
    private readonly foodService: FoodService,
    private readonly router: Router
  ) {}

  findDishes(query: string): void {
    void this.router.navigate(['/menu'], { queryParams: { q: query.trim() || null } });
  }
}
