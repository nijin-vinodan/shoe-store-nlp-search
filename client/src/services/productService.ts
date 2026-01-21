import type { Product } from '../types';

const API_URL = 'http://localhost:5000/api';

export interface FetchProductsParams {
    q?: string;
    brand?: string[];
    size?: number[];
    sort?: 'asc' | 'desc';
}

export const fetchProducts = async (params: FetchProductsParams = {}): Promise<Product[]> => {
    const query = new URLSearchParams();
    if (params.q) query.append('q', params.q);
    if (params.brand && params.brand.length > 0) query.append('brand', params.brand.join(','));
    if (params.size && params.size.length > 0) query.append('size', params.size.join(','));
    if (params.sort) query.append('sort', params.sort);

    const response = await fetch(`${API_URL}/products?${query.toString()}`);
    if (!response.ok) {
        throw new Error('Failed to fetch products');
    }
    return response.json();
};
