
import axiosService from "@/lib/axios";
import { Blog, CreateBlogDTO, UpdateBlogDTO } from "./blog.types";
import { AxiosResponse } from "axios";
import { BaseRequest } from "@/shared/common.types";

const API_URL = "/api/blog";

export const blogService = {
  getBlogs: async (params: BaseRequest): Promise<AxiosResponse<Blog[]>> => {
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

  getBlog: async (id: string): Promise<AxiosResponse<Blog>> => {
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

  create: async (blog: CreateBlogDTO): Promise<AxiosResponse<Blog>> => {
    try {
      const response = await axiosService.post(API_URL, blog);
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
    blog: UpdateBlogDTO
  ): Promise<AxiosResponse<Blog>> => {
    try {
      const response = await axiosService.put(`${API_URL}/${id}`, blog);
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
