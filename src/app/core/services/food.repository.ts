import { Injectable } from '@angular/core';

import foods from '../data/foods.json';
import { FoodItem } from '../models/food-item.interface';

@Injectable({ providedIn: 'root' })
export class FoodRepository {
  getAllFoods(): FoodItem[] {
    return foods.map(food => ({ ...food, tags: [...food.tags] }));
  }

  getFoodById(id: string): FoodItem | undefined {
    const food = foods.find(entry => entry.id === id);
    return food && { ...food, tags: [...food.tags] };
  }
}
