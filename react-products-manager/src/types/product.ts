export interface Rating {
  rate: number;
  count: number;
}

export interface Product {
  id: number;
  title: string;
  price: number | null;
  description: string;
  category: string;
  image: string;
  rating: Rating;
}

export interface ProductForm {
  title: string;
  price: number | null;
  description: string;
  image: string;
  category: string;
}

export type SortField = 'price' | 'rate';
export type SortDirection = 'asc' | 'desc';