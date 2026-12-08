import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { BehaviorSubject } from 'rxjs';

import { CartService } from '../../core/services/cart.service';
import { FoodService } from '../../core/services/food.service';
import { OrderService } from '../../core/services/order.service';
import { OrderConfirmationComponent } from './order-confirmation.component';

describe('OrderConfirmationComponent', () => {
  const params = new BehaviorSubject(convertToParamMap({ id: 'missing' }));
  const customer = { id: 'demo-customer', fullName: 'Demo Customer', phone: '9800000000', email: '' };
  let fixture: ComponentFixture<OrderConfirmationComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    localStorage.removeItem('khanahub_cart');
    localStorage.removeItem('khanahub_orders');
    params.next(convertToParamMap({ id: 'missing' }));
    await TestBed.configureTestingModule({
      imports: [OrderConfirmationComponent, RouterTestingModule],
      providers: [{ provide: ActivatedRoute, useValue: { paramMap: params } }]
    }).compileComponents();
    fixture = TestBed.createComponent(OrderConfirmationComponent);
    host = fixture.nativeElement;
  });

  afterEach(() => {
    localStorage.removeItem('khanahub_cart');
    localStorage.removeItem('khanahub_orders');
  });

  it('looks up the requested local order and renders the saved details', () => {
    const orders = TestBed.inject(OrderService);
    const cart = TestBed.inject(CartService);
    cart.addItem(TestBed.inject(FoodService).getFoodById('3')!, 2);
    const order = orders.createOrder(customer, null, cart.getCart(), 'pickup');
    orders.createOrder({ ...customer, fullName: 'Another Customer' }, null, cart.getCart(), 'pickup');

    params.next(convertToParamMap({ id: order.id }));
    fixture.detectChanges();

    expect(host.querySelector('h1')?.textContent).toBe('Demo order saved');
    expect(host.querySelector('.order-reference strong')?.textContent).toBe(order.orderNumber);
    expect(host.querySelector('.confirmation-fields')?.textContent).toContain('Demo Customer');
    expect(host.querySelector('.confirmation-fields')?.textContent).toContain('Pickup');
    expect(host.querySelector('.order-lines')?.textContent).toContain('2 × NPR 320');
    expect(host.querySelector('.total-line')?.textContent).toContain('NPR 640');
  });

  it('explains an unknown order reference and links home', () => {
    fixture.detectChanges();
    expect(host.querySelector('h1')?.textContent).toBe('Order not found');
    expect(host.querySelector('.empty-state [href="/"]')).not.toBeNull();
  });
});
