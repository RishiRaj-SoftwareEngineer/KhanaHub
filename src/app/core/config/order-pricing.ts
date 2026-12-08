import { CartItem } from '../models/cart-item.interface';
import { Order } from '../models/order.interface';

// Amounts are in paisa. Pickup carries no delivery fee.
export const DELIVERY_FEE = 6000;

export function getOrderTotals(items: readonly CartItem[], fulfillment: Order['fulfillmentType']) {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee = items.length && fulfillment === 'delivery' ? DELIVERY_FEE : 0;
  return { subtotal, deliveryFee, total: subtotal + deliveryFee };
}
