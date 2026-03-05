import {
  InfiniteData,
  UseQueryOptions,
  UseInfiniteQueryOptions,
  useInfiniteQuery,
  useQuery,
} from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { productServices } from '../services/productService';
import {
  Product,
  GetProductsRequest,
  GetProductsResponse,
  GetProductRequest,
  GetProductContentRequest,
  GetProductContentResponse,
  GetRecommendProductsRequest,
  GetRecommendProductsResponse,
  SearchProductByImageRequest,
  ProductImageSearchResult,
} from '../types';
import { SearchRequest, SearchResponse } from '@/features/blog/types';

export const productHooks = {
  useGetProducts: (
    params: GetProductsRequest,
    options?: UseQueryOptions<AxiosResponse<GetProductsResponse>, Error, AxiosResponse<GetProductsResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['products', params],
      queryFn: () => productServices.getProducts(params),
      ...options,
    });
    return { ...query };
  },

  useGetProductsInfinite: (
    params: GetProductsRequest,
    options?: UseInfiniteQueryOptions<
      AxiosResponse<GetProductsResponse>,
      Error,
      InfiniteData<AxiosResponse<GetProductsResponse>>,
      readonly unknown[],
      number
    >,
  ) => {
    const query = useInfiniteQuery({
      queryKey: ['products', params],
      queryFn: ({ pageParam }) => productServices.getProducts({ ...params, PageIndex: pageParam as number }),
      initialPageParam: 1,
      getNextPageParam: (lastPage, pages) => {
        if (lastPage.data?.items && lastPage.data.items.length > 0) {
          return pages.length + 1;
        }
        return undefined;
      },
      ...options,
    });
    return { ...query };
  },

  useGetProduct: (
    params: GetProductRequest,
    options?: UseQueryOptions<AxiosResponse<Product>, Error, AxiosResponse<Product>>,
  ) => {
    const query = useQuery({
      queryKey: ['product', params.customId],
      queryFn: () => productServices.getProduct(params),
      ...options,
    });
    return { ...query };
  },

  useGetContent: (
    params: GetProductContentRequest,
    options?: UseQueryOptions<
      AxiosResponse<GetProductContentResponse>,
      Error,
      AxiosResponse<GetProductContentResponse>
    >,
  ) => {
    const query = useQuery({
      queryKey: ['product-content', params.customId],
      queryFn: () => productServices.getContent(params),
      ...options,
    });
    return { ...query };
  },

  useSearch: (
    params: SearchRequest,
    options?: UseQueryOptions<AxiosResponse<SearchResponse>, Error, AxiosResponse<SearchResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['product-search', params],
      queryFn: () => productServices.search(params),
      ...options,
    });
    return { ...query };
  },

  useSearchByImage: (
    params: SearchProductByImageRequest,
    options?: UseQueryOptions<ProductImageSearchResult, Error, ProductImageSearchResult>,
  ) => {
    const query = useQuery({
      queryKey: ['product-search-by-image', params],
      queryFn: () => productServices.searchByImage(params),
      ...options,
    });
    return { ...query };
  },

  useGetRecommendProducts: (
    params: GetRecommendProductsRequest,
    options?: UseQueryOptions<
      AxiosResponse<GetRecommendProductsResponse>,
      Error,
      AxiosResponse<GetRecommendProductsResponse>
    >,
  ) => {
    const query = useQuery({
      queryKey: ['recommend-products', params],
      queryFn: () => productServices.getRecommendProducts(params),
      ...options,
    });
    return { ...query };
  },
};
