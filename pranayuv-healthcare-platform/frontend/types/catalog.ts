export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  specifications?: string;
  features?: string[];
  imageUrl?: string;
  price?: number;
  inStock: boolean;
}
