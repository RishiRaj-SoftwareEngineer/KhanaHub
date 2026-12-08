import { CartItem } from '../models/cart-item.interface';
import { Order } from '../models/order.interface';
import { StorageService } from '../storage/storage.service';
import { OrderService } from './order.service';

describe('OrderService', () => {
  const storage = new StorageService();
  const key = 'khanahub_orders';
  const customer = { id: 'customer-1', fullName: 'Test Customer', phone: '9800000000', email: '' };
  const address: NonNullable<Order['address']> = {
    id: 'address-1', province: 'Bagmati', district: 'Kathmandu', city: 'Kathmandu',
    area: 'Baneshwor', street: 'Test Street', landmark: '', deliveryInstructions: ''
  };
  let service: OrderService;
  let item: CartItem;

  beforeEach(() => {
    storage.remove(key);
    service = new OrderService(storage);
    item = {
      id: '1', foodId: '1', foodName: 'Buff Momo', image: '', unitPrice: 20000,
      quantity: 2, specialInstructions: '', lineTotal: 3
    };
  });

  afterEach(() => storage.remove(key));

  it('stores an independent snapshot with the exact delivery subtotal, fee, and total', () => {
    const order = service.createOrder(customer, address, [item], 'delivery');
    expect(order.orderNumber).toMatch(/^KH-/);
    expect(order.subtotal).toBe(40000);
    expect(order.deliveryFee).toBe(6000);
    expect(order.total).toBe(46000);
    expect(order.paymentMethod).toBe('cash');
    expect(new OrderService(storage).getOrderById(order.id)).toEqual(order);

    item.quantity = 5;
    expect(order.items[0].quantity).toBe(2);
    expect(order.items[0].lineTotal).toBe(40000);
  });

  it('stores pickup with no fee or delivery address', () => {
    const order = service.createOrder(customer, address, [item], 'pickup');
    expect(order.total).toBe(40000);
    expect(order.deliveryFee).toBe(0);
    expect(order.address).toBeNull();
    expect(order.paymentMethod).toBe('pay-at-pickup');
  });

  it('rejects empty baskets and throws when the local order cannot be saved', () => {
    expect(() => service.createOrder(customer, null, [], 'pickup')).toThrow();
    spyOn(storage, 'set').and.returnValue(false);
    expect(() => service.createOrder(customer, null, [item], 'pickup')).toThrow();
    expect(service.getOrders()).toEqual([]);
  });
});
