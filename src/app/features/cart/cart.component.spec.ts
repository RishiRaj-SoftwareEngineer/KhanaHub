import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { CartService } from '../../core/services/cart.service';
import { FoodService } from '../../core/services/food.service';
import { CartComponent } from './cart.component';

describe('CartComponent', () => {
  let fixture: ComponentFixture<CartComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    localStorage.removeItem('khanahub_cart');
    await TestBed.configureTestingModule({ imports: [CartComponent, RouterTestingModule] }).compileComponents();
    const food = TestBed.inject(FoodService).getFoodById('1')!;
    TestBed.inject(CartService).addItem(food);
    fixture = TestBed.createComponent(CartComponent);
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  afterEach(() => localStorage.removeItem('khanahub_cart'));

  it('updates the quantity, subtotal, and delivery estimate from visible controls', () => {
    expect(host.querySelector('.total-line')?.textContent).toContain('NPR 260');
    host.querySelector<HTMLButtonElement>('[aria-label="Increase Buff Momo quantity"]')!.click();
    fixture.detectChanges();
    expect(host.querySelector('.line-price')?.textContent).toContain('NPR 400');
    expect(host.querySelector('.total-line')?.textContent).toContain('NPR 460');
    host.querySelector<HTMLButtonElement>('[aria-label="Decrease Buff Momo quantity"]')!.click();
    fixture.detectChanges();
    expect(host.querySelector('.total-line')?.textContent).toContain('NPR 260');
  });

  it('shows the empty state and removes checkout when the last item is removed', () => {
    host.querySelector<HTMLButtonElement>('[aria-label="Remove Buff Momo"]')!.click();
    fixture.detectChanges();
    expect(host.querySelector('.empty-state')?.textContent).toContain('Your cart is empty');
    expect(host.querySelector('[href="/checkout"]')).toBeNull();
  });
});
