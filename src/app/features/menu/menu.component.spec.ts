import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { MenuComponent } from './menu.component';

describe('MenuComponent', () => {
  let fixture: ComponentFixture<MenuComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuComponent, RouterTestingModule],
      providers: [{
        provide: ActivatedRoute,
        useValue: { paramMap: of(convertToParamMap({ category: 'thukpa' })), queryParamMap: of(convertToParamMap({ q: 'chicken' })) }
      }]
    }).compileComponents();
    fixture = TestBed.createComponent(MenuComponent);
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('applies route category and home search together and renders a useful empty state', () => {
    expect(host.querySelectorAll('.food-card').length).toBe(1);
    expect(host.querySelector('.food-card h3')?.textContent).toBe('Chicken Thukpa');

    const input = host.querySelector<HTMLInputElement>('#food-search')!;
    input.value = 'momo';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(host.querySelector('.empty-state')?.textContent).toContain('No dishes match');
  });

  it('shows availability and combines category, search, and vegetarian filters', () => {
    const menu = fixture.componentInstance;
    menu.selectCategory('momo');
    menu.onSearch('momo');
    fixture.detectChanges();
    expect(host.querySelectorAll('.food-card').length).toBe(3);
    expect(host.querySelector('.unavailable-label')?.textContent).toBe('Sold out');
    expect(host.querySelector<HTMLButtonElement>('[aria-label="Add Jhol Momo to cart"]')?.disabled).toBeTrue();

    const vegetarian = host.querySelector<HTMLInputElement>('input[type=checkbox]')!;
    vegetarian.click();
    fixture.detectChanges();
    expect(host.querySelectorAll('.food-card').length).toBe(1);
    expect(host.querySelector('.food-card h3')?.textContent).toBe('Veg Momo');
  });
});
