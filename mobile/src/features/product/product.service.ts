
import axiosService from "@/lib/axios";
import { BaseRequest } from "@/features/common.types";
import { CreateProductDTO, Product, UpdateProductDTO } from "./products.types";
import { AxiosResponse } from "axios";

// In a real app, base URL might be configured in .env
const API_URL = "/api/products";

export const productService = {
  getProducts: async (
    params: BaseRequest
  ): Promise<AxiosResponse<Product[]>> => {
    try {
      const response = await axiosService.get(API_URL, {
        params,
      });
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  getProduct: async (id: string): Promise<AxiosResponse<Product>> => {
    try {
      const response = await axiosService.get(`${API_URL}/${id}`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  create: async (
    product: CreateProductDTO
  ): Promise<AxiosResponse<Product>> => {
    try {
      const response = await axiosService.post(API_URL, product);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  update: async (
    id: string,
    product: UpdateProductDTO
  ): Promise<AxiosResponse<Product>> => {
    try {
      const response = await axiosService.put(`${API_URL}/${id}`, product);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },

  delete: async (id: string): Promise<AxiosResponse<boolean>> => {
    try {
      const response = await axiosService.delete(`${API_URL}/${id}`);
      return {
        ...response,
      };
    } catch (error) {
      console.log(error);
      throw error;
    }
  },
};
