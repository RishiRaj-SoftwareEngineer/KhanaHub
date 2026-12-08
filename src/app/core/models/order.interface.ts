import { Address } from './address.interface';
import { CartItem } from './cart-item.interface';
import { Customer } from './customer.interface';

export interface Order {
  id: string;
  orderNumber: string;
  customer: Customer;
  address: Omit<Address, 'customerId'> | null;
  items: CartItem[];
  fulfillmentType: 'delivery' | 'pickup';
  paymentMethod: 'cash' | 'pay-at-pickup';
  subtotal: number;
  deliveryFee: number;
  discount: number;
  tax: number;
  total: number;
  status: string;
  createdAt: string;
}
