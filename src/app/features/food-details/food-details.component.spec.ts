import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { BehaviorSubject } from 'rxjs';

import { CartService } from '../../core/services/cart.service';
import { FoodDetailsComponent } from './food-details.component';

describe('FoodDetailsComponent', () => {
  let fixture: ComponentFixture<FoodDetailsComponent>;
  let host: HTMLElement;
  let cart: CartService;
  const params = new BehaviorSubject(convertToParamMap({ id: '1' }));

  beforeEach(async () => {
    localStorage.removeItem('khanahub_cart');
    params.next(convertToParamMap({ id: '1' }));
    await TestBed.configureTestingModule({
      imports: [FoodDetailsComponent, RouterTestingModule],
      providers: [{ provide: ActivatedRoute, useValue: { paramMap: params } }]
    }).compileComponents();
    fixture = TestBed.createComponent(FoodDetailsComponent);
    cart = TestBed.inject(CartService);
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  afterEach(() => localStorage.removeItem('khanahub_cart'));

  it('adds the selected quantity at the discounted price and opens the cart', () => {
    const navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
    expect(host.querySelector('h1')?.textContent).toBe('Buff Momo');
    expect(host.querySelector<HTMLButtonElement>('[aria-label="Decrease quantity"]')?.disabled).toBeTrue();
    host.querySelector<HTMLButtonElement>('[aria-label="Increase quantity"]')!.click();
    fixture.detectChanges();
    host.querySelector<HTMLButtonElement>('.detail-actions .primary-button')!.click();

    expect(cart.getCart()[0]).toEqual(jasmine.objectContaining({ quantity: 2, lineTotal: 40000 }));
    expect(navigate).toHaveBeenCalledOnceWith(['/cart']);
  });

  it('blocks sold-out dishes and handles unknown IDs on the same route', () => {
    params.next(convertToParamMap({ id: '6' }));
    fixture.detectChanges();
    expect(host.querySelector('h1')?.textContent).toBe('Jhol Momo');
    expect(host.querySelector<HTMLButtonElement>('.detail-actions .primary-button')?.disabled).toBeTrue();
    fixture.componentInstance.addToCart();
    expect(cart.getCart()).toEqual([]);

    params.next(convertToParamMap({ id: 'missing' }));
    fixture.detectChanges();
    expect(host.querySelector('h1')?.textContent).toBe('Dish not found');
  });
});
