import { Injectable } from '@angular/core';

import { FoodItem } from '../models/food-item.interface';
import { FoodRepository } from './food.repository';

@Injectable({ providedIn: 'root' })
export class FoodService {
  constructor(private readonly foodRepository: FoodRepository) {}

  getAllFoods(): FoodItem[] {
    return this.foodRepository.getAllFoods();
  }

  getFoodById(id: string): FoodItem | undefined {
    return this.foodRepository.getFoodById(id);
  }

  getFoodsByCategory(categoryId: string): FoodItem[] {
    return this.getAvailableFoods().filter(food => food.categoryId === categoryId);
  }

  getFeaturedFoods(): FoodItem[] {
    return this.getAvailableFoods().filter(food => food.isFeatured);
  }

  searchFoods(query: string, includeUnavailable = false): FoodItem[] {
    const normalizedQuery = query.trim().toLowerCase();
    const foods = includeUnavailable ? this.getAllFoods() : this.getAvailableFoods();
    if (!normalizedQuery) {
      return foods;
    }

    return foods.filter(food =>
      food.name.toLowerCase().includes(normalizedQuery) ||
      food.description.toLowerCase().includes(normalizedQuery) ||
      food.tags.some(tag => tag.toLowerCase().includes(normalizedQuery))
    );
  }

  getAvailableFoods(): FoodItem[] {
    return this.getAllFoods().filter(food => food.isAvailable);
  }
}
