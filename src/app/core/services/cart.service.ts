import { Injectable } from '@angular/core';
import { BehaviorSubject, distinctUntilChanged, map } from 'rxjs';

import { getOrderTotals } from '../config/order-pricing';
import { CartItem } from '../models/cart-item.interface';
import { FoodItem } from '../models/food-item.interface';
import { Order } from '../models/order.interface';
import { StorageService } from '../storage/storage.service';
import { FoodRepository } from './food.repository';

const CART_KEY = 'khanahub_cart';
const LEGACY_PRICES: Record<string, number> = { '1': 200, '2': 170, '3': 320, '4': 280 };

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly cartSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
  readonly cart$ = this.cartSubject.asObservable();
  readonly itemCount$ = this.cart$.pipe(
    map(items => this.countItems(items)),
    distinctUntilChanged()
  );

  constructor(private readonly storage: StorageService, private readonly foods: FoodRepository) {}

  getCart(): CartItem[] {
    return this.cartSubject.value.map(item => ({ ...item }));
  }

  getItemCount(): number {
    return this.countItems(this.cartSubject.value);
  }

  getTotals(fulfillment: Order['fulfillmentType']) {
    return getOrderTotals(this.cartSubject.value, fulfillment);
  }

  getUnitPrice(food: FoodItem): number {
    return food.discountedPrice > 0 && food.discountedPrice < food.price
      ? food.discountedPrice
      : food.price;
  }

  addItem(food: FoodItem, quantity = 1): boolean {
    if (!food.isAvailable || !Number.isSafeInteger(quantity) || quantity < 1) {
      return false;
    }
    const current = this.cartSubject.value;
    const existing = current.find(item => item.foodId === food.id);
    if (existing) {
      return this.updateQuantity(food.id, existing.quantity + quantity);
    }
    const unitPrice = this.getUnitPrice(food);
    const lineTotal = unitPrice * quantity;
    if (unitPrice < 0 || !Number.isSafeInteger(lineTotal)) {
      return false;
    }
    this.saveCart([...current, {
      id: food.id,
      foodId: food.id,
      foodName: food.name,
      image: food.image,
      unitPrice,
      quantity,
      specialInstructions: '',
      lineTotal
    }]);
    return true;
  }

  updateQuantity(foodId: string, quantity: number): boolean {
    const current = this.cartSubject.value;
    const existing = current.find(item => item.foodId === foodId);
    if (!existing || !Number.isSafeInteger(quantity)) {
      return false;
    }
    const nextQuantity = Math.max(1, quantity);
    const lineTotal = existing.unitPrice * nextQuantity;
    if (!Number.isSafeInteger(lineTotal)) {
      return false;
    }
    this.saveCart(current.map(item => item === existing
      ? { ...item, quantity: nextQuantity, lineTotal }
      : item));
    return true;
  }

  removeItem(foodId: string): void {
    this.saveCart(this.cartSubject.value.filter(item => item.foodId !== foodId));
  }

  clearCart(): void {
    this.storage.remove(CART_KEY);
    this.cartSubject.next([]);
  }

  syncCart(event: StorageEvent): void {
    if (event.key === CART_KEY || event.key === null) {
      this.cartSubject.next(this.loadCart());
    }
  }

  private countItems(items: readonly CartItem[]): number {
    return items.reduce((count, item) => count + item.quantity, 0);
  }

  private loadCart(): CartItem[] {
    const saved = this.storage.get<unknown[]>(CART_KEY);
    if (!Array.isArray(saved)) {
      return [];
    }
    return saved.filter(isCartItem).flatMap(item => {
      const food = this.foods.getFoodById(item.foodId);
      if (food && !food.isAvailable) {
        return [];
      }
      // Original catalog rows used rupees where the cart expected paisa.
      const unitPrice = item.unitPrice === LEGACY_PRICES[item.foodId]
        ? item.unitPrice * 100
        : item.unitPrice;
      const lineTotal = unitPrice * item.quantity;
      if (!Number.isSafeInteger(lineTotal)) {
        return [];
      }
      return [{ ...item, image: food?.image ?? item.image, unitPrice, lineTotal }];
    });
  }

  private saveCart(items: CartItem[]): void {
    this.storage.set(CART_KEY, items);
    this.cartSubject.next(items);
  }
}

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') {
    return false;
  }
  const item = value as Partial<CartItem>;
  return typeof item.id === 'string' &&
    typeof item.foodId === 'string' &&
    typeof item.foodName === 'string' &&
    typeof item.image === 'string' &&
    typeof item.unitPrice === 'number' &&
    Number.isSafeInteger(item.unitPrice) &&
    item.unitPrice >= 0 &&
    typeof item.quantity === 'number' &&
    Number.isSafeInteger(item.quantity) &&
    item.quantity > 0 &&
    typeof item.specialInstructions === 'string';
}
