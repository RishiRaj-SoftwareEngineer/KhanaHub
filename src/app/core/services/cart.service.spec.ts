import { StorageService } from '../storage/storage.service';
import { CartService } from './cart.service';
import { FoodRepository } from './food.repository';

describe('CartService', () => {
  const key = 'khanahub_cart';
  const storage = new StorageService();
  const foods = new FoodRepository();
  const buff = foods.getFoodById('1')!;
  let service: CartService;

  beforeEach(() => {
    storage.remove(key);
    service = new CartService(storage, foods);
  });

  afterEach(() => storage.remove(key));

  it('adds quantities in one line at the discounted unit price and persists the result', () => {
    service.addItem(buff, 2);
    service.addItem(buff);
    expect(service.getItemCount()).toBe(3);

    const reloaded = new CartService(storage, foods);
    expect(reloaded.getCart().length).toBe(1);
    expect(reloaded.getCart()[0]).toEqual(jasmine.objectContaining({
      quantity: 3, unitPrice: 20000, lineTotal: 60000
    }));
    expect(reloaded.getTotals('delivery')).toEqual({ subtotal: 60000, deliveryFee: 6000, total: 66000 });
    expect(reloaded.getTotals('pickup')).toEqual({ subtotal: 60000, deliveryFee: 0, total: 60000 });
  });

  it('updates quantity, removes a line, and clears saved data', () => {
    service.addItem(buff);
    service.updateQuantity(buff.id, 3);
    expect(service.getCart()[0].lineTotal).toBe(60000);

    service.removeItem(buff.id);
    expect(service.getItemCount()).toBe(0);
    service.addItem(buff);
    service.clearCart();
    expect(new CartService(storage, foods).getCart()).toEqual([]);
  });

  it('rejects sold-out items and fractional or invalid quantities', () => {
    expect(service.addItem(foods.getFoodById('6')!)).toBeFalse();
    expect(service.addItem(buff, 1.25)).toBeFalse();
    service.addItem(buff);
    expect(service.updateQuantity(buff.id, Infinity)).toBeFalse();
    expect(service.getItemCount()).toBe(1);
  });

  it('restores a pre-remodel cart with its photo and corrected paisa totals', () => {
    storage.set(key, [
      { id: '1', foodId: '1', foodName: 'Buff Momo', image: '',
        unitPrice: 200, quantity: 2, specialInstructions: '', lineTotal: 400 },
      null
    ]);

    expect(new CartService(storage, foods).getCart()).toEqual([
      jasmine.objectContaining({ image: buff.image, unitPrice: 20000, quantity: 2, lineTotal: 40000 })
    ]);
  });
});
