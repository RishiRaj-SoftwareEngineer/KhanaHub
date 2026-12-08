export interface FoodItem {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  imageAlt?: string;
  price: number;
  discountedPrice: number;
  isVegetarian: boolean;
  isAvailable: boolean;
  isFeatured: boolean;
  preparationTime: string;
  tags: string[];
}
