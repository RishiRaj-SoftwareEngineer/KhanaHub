import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Category } from '../../../../core/models/category.interface';
import { FoodImageComponent } from '../../../../shared/food-image/food-image.component';

@Component({
  selector: 'kh-category-card',
  standalone: true,
  imports: [RouterLink, FoodImageComponent],
  template: `
    <a class="category-card" [routerLink]="['/menu', category.slug]">
      <kh-food-image class="category-photo" [src]="category.image"></kh-food-image>
      <span class="category-copy">
        <strong>{{ category.name }}</strong>
        <span>{{ category.description }}</span>
      </span>
      <i class="pi pi-chevron-right" aria-hidden="true"></i>
    </a>
  `
})
export class CategoryCardComponent {
  @Input() category!: Category;
}
