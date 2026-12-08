export interface CartItem {
  id: string;
  foodId: string;
  foodName: string;
  image: string;
  unitPrice: number;
  quantity: number;
  specialInstructions: string;
  lineTotal: number;
}