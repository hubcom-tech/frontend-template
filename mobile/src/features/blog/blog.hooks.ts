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
import { blogService } from "./blog.service";
import { BaseRequest } from "@/features/common.types";
import { Blog, CreateBlogDTO, UpdateBlogDTO } from "./blog.types";

export const blogHooks = {
  useGetBlogs: (
    params: BaseRequest,
    options?: UseQueryOptions<AxiosResponse<Blog[]>, Error, AxiosResponse<Blog[]>>
  ) => {
    const query = useQuery({
      queryKey: ["blogs", params],
      queryFn: () => blogService.getBlogs(params),
      ...options,
    });
    return { ...query };
  },
  useGetBlogsInfinite: (
    params: BaseRequest,
    options?: UseInfiniteQueryOptions<
      AxiosResponse<Blog[]>,
      Error,
      InfiniteData<AxiosResponse<Blog[]>>,
      readonly unknown[],
      number
    >
  ) => {
    const query = useInfiniteQuery({
      queryKey: ["blogs", params],
      queryFn: ({ pageParam }) =>
        blogService.getBlogs({ ...params, page: pageParam as number }),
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

  useGetBlog: (id: string, options?: UseQueryOptions<AxiosResponse<Blog>, Error, AxiosResponse<Blog>>) => {
    const query = useQuery({
      queryKey: ["blog", id],
      queryFn: () => blogService.getBlog(id),
      ...options,
    });
    return { ...query };
  },

  useCreateBlog: (
    options?: UseMutationOptions<AxiosResponse<Blog>, Error, CreateBlogDTO, CreateBlogDTO>
  ) => {
    const mutation = useMutation({
      mutationKey: ["create-blog"],
      mutationFn: (blog: CreateBlogDTO) => blogService.create(blog),
      ...options,
    });
    return { ...mutation };
  },

  useUpdateBlog: (
    options?: UseMutationOptions<
      AxiosResponse<Blog>,
      Error,
      { id: string; blog: UpdateBlogDTO }
    >
  ) => {
    const mutation = useMutation({
      mutationKey: ["update-blog"],
      mutationFn: (params: { id: string; blog: UpdateBlogDTO }) =>
        blogService.update(params.id, params.blog),
      ...options,
    });
    return { ...mutation };
  },

  useDeleteBlog: (
    options?: UseMutationOptions<AxiosResponse<boolean>, Error, string>
  ) => {
    const mutation = useMutation({
      mutationKey: ["delete-blog"],
      mutationFn: (id: string) => blogService.delete(id),
      ...options,
    });
    return { ...mutation };
  },
};
