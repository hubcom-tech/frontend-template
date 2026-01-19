import {
  InfiniteData,
  UseMutationOptions,
  UseQueryOptions,
  UseInfiniteQueryOptions,
  useInfiniteQuery,
  useMutation,
  useQuery,
} from "@tanstack/react-query";
import { AxiosResponse } from "axios";
import { BaseRequest } from "@/features/common.types";
import { productService } from "./product.service";
import { Product, CreateProductDTO, UpdateProductDTO } from "./products.types";


export const productHooks = {
  useGetProducts: (
    params: BaseRequest,
    options?: UseQueryOptions<unknown, Error, AxiosResponse<Product[]>>
  ) => {
    const query = useQuery({
      queryKey: ["products", params],
      queryFn: () => productService.getProducts(params),
      ...options,
    });
    return { ...query };
  },
  useGetProductsInfinite: (
    params: BaseRequest,
    options?: UseInfiniteQueryOptions<
      AxiosResponse<Product[]>,
      Error,
      InfiniteData<AxiosResponse<Product[]>>,
      readonly unknown[],
      number
    >
  ) => {
    const query = useInfiniteQuery({
      queryKey: ["products", params],
      queryFn: ({ pageParam }) =>
        productService.getProducts({ ...params, page: pageParam as number }),
      initialPageParam: 1,
      getNextPageParam: (lastPage, pages) => {
        if (lastPage.data && lastPage.data.length > 0) {
          return pages.length + 1;
        }
        return undefined;
      },
      ...options,
    });
    return { ...query };
  },

  useGetProduct: (
    id: string,
    options?: UseQueryOptions<AxiosResponse<Product>, Error, AxiosResponse<Product>>
  ) => {
    const query = useQuery({
      queryKey: ["product", id],
      queryFn: () => productService.getProduct(id),
      ...options,
    });
    return { ...query };
  },

  useCreateProduct: (
    options?: UseMutationOptions<
      unknown,
      Error,
      CreateProductDTO,
      CreateProductDTO
    >
  ) => {
    const mutation = useMutation({
      mutationKey: ["create-product"],
      mutationFn: (product: CreateProductDTO) => productService.create(product),
      ...options,
    });
    return { ...mutation };
  },

  useUpdateProduct: (
    options?: UseMutationOptions<
      unknown,
      Error,
      { id: string; product: UpdateProductDTO }
    >
  ) => {
    const mutation = useMutation({
      mutationKey: ["update-product"],
      mutationFn: (params: { id: string; product: UpdateProductDTO }) =>
        productService.update(params.id, params.product),
      ...options,
    });
    return { ...mutation };
  },

  useDeleteProduct: (
    options?: UseMutationOptions<AxiosResponse<boolean>, Error, string>
  ) => {
    const mutation = useMutation({
      mutationKey: ["delete-product"],
      mutationFn: (id: string) => productService.delete(id),
      ...options,
    });
    return { ...mutation };
  },
};
