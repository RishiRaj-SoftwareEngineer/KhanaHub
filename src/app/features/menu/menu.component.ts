import { NgFor, NgIf } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { combineLatest } from 'rxjs';

import { FoodItem } from '../../core/models/food-item.interface';
import { CategoryRepository } from '../../core/services/category.repository';
import { FoodService } from '../../core/services/food.service';
import { FoodCardComponent } from './components/food-card/food-card.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';

@Component({
  selector: 'kh-menu',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, FoodCardComponent, SearchBarComponent],
  templateUrl: './menu.component.html'
})
export class MenuComponent implements OnDestroy {
  readonly categories = this.categoryRepository.getActive();
  currentCategory = '';
  searchQuery = '';
  vegetarianOnly = false;
  filteredFoods: FoodItem[] = [];
  private readonly routeState = combineLatest([this.route.paramMap, this.route.queryParamMap])
    .subscribe(([params, query]) => {
      const slug = params.get('category');
      this.currentCategory = this.categories.find(category => category.slug === slug)?.slug ?? '';
      this.searchQuery = query.get('q') ?? '';
      this.reloadFoods();
    });

  constructor(
    private readonly categoryRepository: CategoryRepository,
    private readonly foodService: FoodService,
    private readonly route: ActivatedRoute
  ) {}

  ngOnDestroy(): void {
    this.routeState.unsubscribe();
  }

  onSearch(query: string): void {
    this.searchQuery = query;
    this.reloadFoods();
  }

  selectCategory(slug: string): void {
    this.currentCategory = slug;
    this.reloadFoods();
  }

  resetFilters(): void {
    this.currentCategory = '';
    this.searchQuery = '';
    this.vegetarianOnly = false;
    this.reloadFoods();
  }

  reloadFoods(): void {
    const category = this.categories.find(item => item.slug === this.currentCategory);
    const foods = this.foodService.searchFoods(this.searchQuery, true);
    this.filteredFoods = foods.filter(food =>
      (!category || food.categoryId === category.id) &&
      (!this.vegetarianOnly || food.isVegetarian)
    );
  }

  trackFood(_index: number, food: FoodItem): string {
    return food.id;
  }
}
