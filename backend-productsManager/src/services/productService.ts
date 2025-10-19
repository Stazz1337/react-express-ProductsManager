import { Product, ProductCreation } from '../models/Product';
import initialProducts from '../../products.json';

let products: Product[] = initialProducts.map((p, index) => ({
  ...p,
  id: index + 1, 
}));

const generateId = (): number => {
  const maxId = products.reduce((max, p) => (p.id > max ? p.id : max), 0);
  return maxId + 1;
};

export const productService = {
  findAll: (): Product[] => {
    return products;
  },

  findById: (id: number): Product | undefined => {
    return products.find((p) => p.id === id);
  },

  create: (data: ProductCreation): Product => {
    const newProduct: Product = {
      id: generateId(),
      ...data,
      rating: {
        rate: data.rating?.rate ?? 0,
        count: data.rating?.count ?? 0,
      },
    };
    products.push(newProduct);
    return newProduct;
  },

  update: (id: number, data: Partial<Product>): Product | undefined => {
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) return undefined;

    const updatedProduct = {
      ...products[index],
      ...data,
      rating: {
        ...products[index].rating,
        ...data.rating,
      },
      id: products[index].id,
    };

    products[index] = updatedProduct;
    return updatedProduct;
  },

  remove: (id: number): boolean => {
    const initialLength = products.length;
    products = products.filter((p) => p.id !== id);
    return products.length < initialLength;
  },

  findCategories: (): string[] => {
        const categories = products.map(p => p.category);
        return Array.from(new Set(categories));
    }
};