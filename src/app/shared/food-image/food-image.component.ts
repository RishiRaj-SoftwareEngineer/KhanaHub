import { NgIf } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'kh-food-image',
  standalone: true,
  imports: [NgIf],
  template: `
    <img
      *ngIf="!fallbackFailed; else unavailable"
      [src]="failed || !src ? fallbackImage : src"
      [alt]="(failed || !src) && alt ? fallbackLabel : alt"
      [attr.srcset]="!failed && srcset ? srcset : null"
      [attr.sizes]="!failed && srcset ? sizes : null"
      [attr.loading]="priority ? 'eager' : 'lazy'"
      [attr.fetchpriority]="priority ? 'high' : null"
      [attr.decoding]="priority ? null : 'async'"
      width="800"
      height="600"
      (error)="useFallback()">
    <ng-template #unavailable>
      <span class="photo-unavailable" role="img"
        [attr.aria-label]="alt ? fallbackLabel : null"
        [attr.aria-hidden]="alt ? null : 'true'">
        <i class="pi pi-image" aria-hidden="true"></i>KhanaHub
      </span>
    </ng-template>
  `
})
export class FoodImageComponent implements OnChanges {
  @Input() src = '';
  @Input() alt = '';
  @Input() srcset = '';
  @Input() sizes = '';
  @Input() priority = false;

  readonly fallbackImage = 'assets/images/food/khanahub-fallback.webp';
  readonly fallbackLabel = 'KhanaHub dish photo unavailable';
  failed = false;
  fallbackFailed = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['src'] || changes['srcset']) {
      this.failed = false;
      this.fallbackFailed = false;
    }
  }

  useFallback(): void {
    if (this.failed || !this.src) {
      this.fallbackFailed = true;
      return;
    }
    this.failed = true;
  }
}
