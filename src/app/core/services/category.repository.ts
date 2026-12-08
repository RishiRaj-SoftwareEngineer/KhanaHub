import { Injectable } from '@angular/core';

import categories from '../data/categories.json';
import { Category } from '../models/category.interface';

@Injectable({ providedIn: 'root' })
export class CategoryRepository {
  getAll(): Category[] {
    return categories.map(category => ({ ...category }));
  }

  getActive(): Category[] {
    return this.getAll()
      .filter(category => category.isActive)
      .sort((left, right) => left.displayOrder - right.displayOrder);
  }

  getById(id: string): Category | undefined {
    return this.getAll().find(category => category.id === id);
  }
}
