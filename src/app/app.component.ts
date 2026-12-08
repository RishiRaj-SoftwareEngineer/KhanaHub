import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';

import { CartService } from './core/services/cart.service';

@Component({
  selector: 'kh-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  @ViewChild('mainContent', { static: true }) private mainContent!: ElementRef<HTMLElement>;
  isOnline = typeof navigator === 'undefined' || navigator.onLine;
  private firstPage = true;

  constructor(readonly cart: CartService) {}

  @HostListener('window:online')
  @HostListener('window:offline')
  updateConnection(): void {
    this.isOnline = navigator.onLine;
  }

  @HostListener('window:storage', ['$event'])
  updateCart(event: StorageEvent): void {
    this.cart.syncCart(event);
  }

  focusPage(): void {
    if (this.firstPage) {
      this.firstPage = false;
      return;
    }
    this.mainContent.nativeElement.focus({ preventScroll: true });
  }

  skipToContent(event: Event): void {
    event.preventDefault();
    this.mainContent.nativeElement.focus();
  }
}
