import { Injectable } from '@angular/core';

import { getOrderTotals } from '../config/order-pricing';
import { CartItem } from '../models/cart-item.interface';
import { Order } from '../models/order.interface';
import { StorageService } from '../storage/storage.service';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly storageKey = 'khanahub_orders';

  constructor(private readonly storage: StorageService) {}

  createOrder(
    customer: Order['customer'],
    address: Order['address'],
    items: readonly CartItem[],
    fulfillment: Order['fulfillmentType'],
    paymentMethod: Order['paymentMethod'] = fulfillment === 'pickup' ? 'pay-at-pickup' : 'cash'
  ): Order {
    if (!items.length) {
      throw new Error('An order requires at least one item.');
    }
    if (fulfillment === 'delivery' && !address) {
      throw new Error('Delivery requires an address.');
    }
    const timestamp = new Date();
    const random = globalThis.crypto.getRandomValues(new Uint32Array(2));
    const suffix = Array.from(random, value => value.toString(36).padStart(7, '0')).join('');
    const orderItems = items.map(item => ({ ...item, lineTotal: item.unitPrice * item.quantity }));
    const order: Order = {
      id: timestamp.getTime() + '-' + suffix,
      orderNumber: 'KH-' + timestamp.getTime() + '-' + suffix.toUpperCase(),
      customer: { ...customer },
      address: fulfillment === 'delivery' && address ? { ...address } : null,
      items: orderItems,
      fulfillmentType: fulfillment,
      paymentMethod,
      ...getOrderTotals(orderItems, fulfillment),
      discount: 0,
      tax: 0,
      status: 'saved',
      createdAt: timestamp.toISOString()
    };

    if (!this.storage.set(this.storageKey, [...this.getOrders(), order])) {
      throw new Error('The order could not be saved in browser storage.');
    }
    return order;
  }

  getOrders(): Order[] {
    const saved = this.storage.get<Order[]>(this.storageKey);
    return Array.isArray(saved)
      ? saved.filter(order => typeof order?.id === 'string' &&
        typeof order.orderNumber === 'string' && !!order.customer && Array.isArray(order.items))
      : [];
  }

  getOrderById(id: string): Order | undefined {
    return this.getOrders().find(order => order.id === id);
  }
}
