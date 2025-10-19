import type { Product, SortField, SortDirection } from '../types/product';

export const sortProducts = (products: Product[], field: SortField, direction: SortDirection): Product[] => {
  if (!products) return [];

  return [...products].sort((a, b) => {
    let aVal: number;
    let bVal: number;

    if (field === 'price') {
      aVal = a.price ?? 0;
      bVal = b.price ?? 0;
    } else {
      
      aVal = a.rating?.rate || 0;
      bVal = b.rating?.rate || 0;
    }

    if (aVal < bVal) return direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return direction === 'asc' ? 1 : -1;
    return 0;
  });
};