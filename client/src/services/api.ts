import axios from 'axios';
import { Product, CreateProductInput } from '../types';

const API_BASE_URL = import.meta.env.VITE_APP_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all products
export const getAllProducts = async (): Promise<Product[]> => {
  try {
    const response = await apiClient.get('/products');
    return response.data.products;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

// Get single product
export const getProductById = async (id: string): Promise<Product> => {
  try {
    const response = await apiClient.get(`/products/${id}`);
    return response.data.product;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
};

// Create product
export const createProduct = async (data: CreateProductInput): Promise<Product> => {
  try {
    const response = await apiClient.post('/products', data);
    return response.data.product;
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
};

// Update product
export const updateProduct = async (
  id: string,
  data: Partial<CreateProductInput>
): Promise<Product> => {
  try {
    const response = await apiClient.put(`/products/${id}`, data);
    return response.data.product;
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
};

// Delete product
export const deleteProduct = async (id: string): Promise<void> => {
  try {
    await apiClient.delete(`/products/${id}`);
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
};

export default apiClient;
