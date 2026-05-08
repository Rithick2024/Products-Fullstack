import { api } from './api';
import { Product } from '../types/product';

export const productService = {
  getProducts: async (params: {
    page: number;
    limit: number;
    search?: string;
    category?: string;
    is_active?: string;
    sort_by?: string;
    sort_order?: string;
  }) => {
    const queryParams = new URLSearchParams();
    queryParams.append('page', params.page.toString());
    queryParams.append('limit', params.limit.toString());
    if (params.search) queryParams.append('search', params.search);
    if (params.category) queryParams.append('category', params.category);
    if (params.is_active !== '') queryParams.append('is_active', params.is_active || '');
    if (params.sort_by) queryParams.append('sort_by', params.sort_by);
    if (params.sort_order) queryParams.append('sort_order', params.sort_order);

    const res = await api.get(`/products/?${queryParams.toString()}`);
    return res.data;
  },

  getCategories: async () => {
    const res = await api.get('/products/categories');
    return res.data;
  },

  createProduct: async (product: Product) => {
    const res = await api.post('/products/', product);
    return res.data;
  },

  updateProduct: async (id: string, product: Product) => {
    const res = await api.put(`/products/${id}`, product);
    return res.data;
  },

  deleteProduct: async (id: string) => {
    const res = await api.delete(`/products/${id}`);
    return res.data;
  }
};
