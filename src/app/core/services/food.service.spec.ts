import { FoodRepository } from './food.repository';
import { FoodService } from './food.service';

describe('FoodService', () => {
  const service = new FoodService(new FoodRepository());

  it('finds dishes by ID and keeps the available category API', () => {
    expect(service.getFoodById('3')?.name).toBe('Chicken Thukpa');
    expect(service.getFoodById('missing')).toBeUndefined();
    expect(service.getFoodsByCategory('1').map(food => food.name)).toEqual(['Buff Momo', 'Veg Momo']);
    expect(service.getFoodsByCategory('3').map(food => food.name)).toEqual(['Dal Bhat Set']);
  });

  it('matches trimmed search terms in names, descriptions, or tags', () => {
    expect(service.searchFoods(' BuFF ').map(food => food.id)).toEqual(['1']);
    expect(service.searchFoods('BROTH').map(food => food.id)).toEqual(['3', '4']);
    expect(service.searchFoods('steamed').map(food => food.id)).toEqual(['1', '2']);
    expect(service.searchFoods('not on the menu')).toEqual([]);
  });

  it('only includes sold-out dishes when the menu asks for them', () => {
    expect(service.searchFoods('jhol momo')).toEqual([]);
    expect(service.searchFoods('jhol momo', true).map(food => food.isAvailable)).toEqual([false]);
    expect(service.getFeaturedFoods().map(food => food.id)).toEqual(['1', '3', '5']);
  });
});
