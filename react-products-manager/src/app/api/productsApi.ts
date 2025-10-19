import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Product, ProductForm } from '../../types/product';

const BASE_URL = 'http://localhost:3001/api/'; 

const productTag = 'Product';

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  tagTypes: [productTag],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => 'products',
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: productTag, id } as const)),
              { type: productTag, id: 'LIST' },
            ]
          : [{ type: productTag, id: 'LIST' }],
    }),
    
    getCategories: builder.query<string[], void>({
      query: () => 'products/categories',
    }),

    addProduct: builder.mutation<Product, ProductForm>({
      query: (newProduct) => ({
        url: 'products',
        method: 'POST',
        body: newProduct,
      }),
      invalidatesTags: [{ type: productTag, id: 'LIST' }],
    }),

    updateProduct: builder.mutation<Product, Partial<Product> & { id: number }>({
      query: ({ id, ...patch }) => ({
        url: `products/${id}`,
        method: 'PUT',
        body: patch,
      }),

      invalidatesTags: (result, error, { id }) => [{ type: productTag, id }],
    }),

    deleteProduct: builder.mutation<{ success: boolean; id: number }, number>({
      query: (id) => ({
        url: `products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [{ type: productTag, id: 'LIST' }],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetCategoriesQuery,
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;