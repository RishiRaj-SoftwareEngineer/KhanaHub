import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

import { HomeComponent } from '../home.component';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;
  let host: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HomeComponent, RouterTestingModule] }).compileComponents();
    fixture = TestBed.createComponent(HomeComponent);
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('links to category routes and shows the featured dishes with an eager hero photo', () => {
    expect(host.querySelector('.category-card[href="/menu/momo"]')?.textContent).toContain('Momo');
    expect(host.querySelectorAll('.food-card').length).toBe(3);
    expect(host.querySelector('.hero-photo')?.getAttribute('href')).toBe('/food/1');
    expect(host.querySelector('.hero-photo img')?.getAttribute('fetchpriority')).toBe('high');
    expect(host.querySelector('.food-card img')?.getAttribute('loading')).toBe('lazy');
  });

  it('carries the home search to the menu', () => {
    const navigate = spyOn(TestBed.inject(Router), 'navigate').and.resolveTo(true);
    const input = host.querySelector<HTMLInputElement>('#home-search')!;
    input.value = '  thukpa ';
    input.dispatchEvent(new Event('input'));
    input.form!.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(navigate).toHaveBeenCalledOnceWith(['/menu'], { queryParams: { q: 'thukpa' } });
  });
});
