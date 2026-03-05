import {
  InfiniteData,
  UseQueryOptions,
  UseInfiniteQueryOptions,
  useInfiniteQuery,
  useQuery,
} from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { blogServices } from '../services/blogService';
import { Blog, GetBlogContentResponse, GetBlogsResponse, SearchRequest, SearchResponse } from '../types';
import { BaseRequest } from '@/shared/common.types';

export const blogHooks = {
  useGetBlogs: (
    params: BaseRequest,
    options?: UseQueryOptions<AxiosResponse<GetBlogsResponse>, Error, AxiosResponse<GetBlogsResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['blogs', params],
      queryFn: () => blogServices.getBlogs(params),
      ...options,
    });
    return { ...query };
  },
  useGetBlogsInfinite: (
    params: BaseRequest,
    options?: UseInfiniteQueryOptions<
      AxiosResponse<GetBlogsResponse>,
      Error,
      InfiniteData<AxiosResponse<GetBlogsResponse>>,
      readonly unknown[],
      number
    >,
  ) => {
    const query = useInfiniteQuery({
      queryKey: ['blogs', params],
      queryFn: ({ pageParam }) => blogServices.getBlogs({ ...params, PageIndex: pageParam as number }),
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

  useGetBlog: (id: string, options?: UseQueryOptions<AxiosResponse<Blog>, Error, AxiosResponse<Blog>>) => {
    const query = useQuery({
      queryKey: ['blog', id],
      queryFn: () => blogServices.getBlog(id),
      ...options,
    });
    return { ...query };
  },

  useGetContent: (
    customId: string,
    options?: UseQueryOptions<AxiosResponse<GetBlogContentResponse>, Error, AxiosResponse<GetBlogContentResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['blog-content', customId],
      queryFn: () => blogServices.getContent(customId),
      ...options,
    });
    return { ...query };
  },

  useSearch: (
    params: SearchRequest,
    options?: UseQueryOptions<AxiosResponse<SearchResponse>, Error, AxiosResponse<SearchResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['search', params],
      queryFn: () => blogServices.search(params),
      ...options,
    });
    return { ...query };
  },
};
