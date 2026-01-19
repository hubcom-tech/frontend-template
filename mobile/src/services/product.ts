import axios from 'axios';

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    }

// NOTE: For Android Emulator use 'http://10.0.2.2:3000'
// NOTE: For iOS Simulator use 'http://localhost:3000'
// NOTE: For Physical Device use your machine's LAN IP (e.g., 'http://192.168.1.5:3000')
const API_URL = 'http://localhost:3000/api/products';

export const ProductService = {
  getAll: async (): Promise<Product[]> => {
    try {
      const response = await axios.get(API_URL);
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  },

  getById: async (id: string): Promise<Product | null> => {
    try {
      const response = await axios.get(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product detail:', error);
      return null;
    }
  },
};
