import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { CartService } from '../../core/services/cart.service';
import { FoodService } from '../../core/services/food.service';
import { OrderService } from '../../core/services/order.service';
import { StorageService } from '../../core/storage/storage.service';
import { CheckoutComponent } from './checkout.component';

describe('CheckoutComponent', () => {
  let fixture: ComponentFixture<CheckoutComponent>;
  let host: HTMLElement;
  let checkout: CheckoutComponent;
  let cart: CartService;
  let orders: OrderService;

  beforeEach(async () => {
    localStorage.removeItem('khanahub_cart');
    localStorage.removeItem('khanahub_orders');
    await TestBed.configureTestingModule({ imports: [CheckoutComponent, RouterTestingModule] }).compileComponents();
    cart = TestBed.inject(CartService);
    orders = TestBed.inject(OrderService);
    cart.addItem(TestBed.inject(FoodService).getFoodById('1')!, 2);
    fixture = TestBed.createComponent(CheckoutComponent);
    checkout = fixture.componentInstance;
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.removeItem('khanahub_cart');
    localStorage.removeItem('khanahub_orders');
  });

  function enterContact(): void {
    checkout.form.patchValue({ fullName: 'Sample Customer', phone: '+977 9800000000' });
  }

  function enterAddress(): void {
    checkout.form.controls.address.patchValue({
      province: 'Bagmati', district: 'Kathmandu', city: 'Kathmandu',
      area: 'Baneshwor', street: '123 Test Street'
    });
  }

  it('requires meaningful contact and address data and shows inline validation', () => {
    checkout.form.patchValue({ fullName: '   ', phone: '+++++++' });
    checkout.placeOrder();
    fixture.detectChanges();

    expect(host.querySelector('#name-error')?.textContent).toContain('Enter your full name');
    expect(host.querySelector('#phone-error')?.textContent).toContain('7 to 15 digits');
    expect(host.querySelector('#street-error')?.textContent).toContain('street address');
    expect(orders.getOrders()).toEqual([]);

    enterContact();
    enterAddress();
    expect(checkout.form.valid).toBeTrue();
  });

  it('switches the address, payment method, and total between delivery and pickup', () => {
    enterContact();
    expect(host.querySelector('.total-line')?.textContent).toContain('NPR 460');

    host.querySelector<HTMLInputElement>('input[value="pickup"]')!.click();
    fixture.detectChanges();

    expect(checkout.form.valid).toBeTrue();
    expect(host.querySelector('#street')).toBeNull();
    expect(host.querySelector('.payment-panel')?.textContent).toContain('Pay at pickup');
    expect(host.querySelector('.total-line')?.textContent).toContain('NPR 400');

    host.querySelector<HTMLInputElement>('input[value="delivery"]')!.click();
    fixture.detectChanges();
    expect(host.querySelector('#street')).not.toBeNull();
    expect(checkout.form.invalid).toBeTrue();
  });

  it('saves the order before clearing the cart and ignores a duplicate submit', () => {
    const navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
    enterContact();
    enterAddress();
    checkout.placeOrder();
    checkout.placeOrder();

    expect(orders.getOrders().length).toBe(1);
    const order = orders.getOrders()[0];
    expect(order.total).toBe(46000);
    expect(order.address?.street).toBe('123 Test Street');
    expect(cart.getCart()).toEqual([]);
    expect(navigate).toHaveBeenCalledOnceWith(['/order-confirmation', order.id]);
  });

  it('keeps the cart and reports a retryable error when the storage write fails', () => {
    enterContact();
    enterAddress();
    const save = spyOn(TestBed.inject(StorageService), 'set').and.returnValue(false);
    const navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
    checkout.placeOrder();
    fixture.detectChanges();

    expect(cart.getItemCount()).toBe(2);
    expect(orders.getOrders()).toEqual([]);
    expect(host.querySelector('[role="alert"]')?.textContent).toContain('cart is still available');
    expect(navigate).not.toHaveBeenCalled();
    save.and.callThrough();
    checkout.placeOrder();
    expect(orders.getOrders().length).toBe(1);
    expect(cart.getItemCount()).toBe(0);
  });

  it('offers a menu link and prevents checkout with an empty cart', () => {
    cart.clearCart();
    fixture.detectChanges();
    checkout.placeOrder();
    expect(host.querySelector('form')).toBeNull();
    expect(host.querySelector('.empty-state [href="/menu"]')).not.toBeNull();
    expect(orders.getOrders()).toEqual([]);
  });
});
