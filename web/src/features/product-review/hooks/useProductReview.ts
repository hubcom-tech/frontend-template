import { useMutation, UseMutationOptions, useQuery, UseQueryOptions } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { productReviewServices } from '../services/productReviewService';
import { CreateProductReviewRequest, GetProductReviewsRequest, ProductReview, ProductReviewsResponse } from '../types';

export const productReviewHooks = {
  useGetProductReviews: (
    params: GetProductReviewsRequest,
    options?: UseQueryOptions<AxiosResponse<ProductReviewsResponse>, Error, AxiosResponse<ProductReviewsResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['product-reviews', params],
      queryFn: () => productReviewServices.getProductReviews(params),
      ...options,
    });
    return { ...query };
  },

  useCreateProductReview: (
    sourceId: string,
    options?: UseMutationOptions<AxiosResponse<ProductReview['id']>, Error, CreateProductReviewRequest>,
  ) => {
    const mutation = useMutation({
      mutationKey: ['create-product-review', sourceId],
      mutationFn: (params: CreateProductReviewRequest) => productReviewServices.createProductReview(sourceId, params),
      ...options,
    });
    return { ...mutation };
  },
};
