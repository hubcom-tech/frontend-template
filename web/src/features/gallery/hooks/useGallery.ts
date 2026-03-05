import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import { galleryServices } from '../services/galleryService';
import { GetGalleryRequest, GetGalleryResponse } from '../types';

export const galleryHooks = {
  useGetGallery: (
    params?: GetGalleryRequest,
    options?: UseQueryOptions<AxiosResponse<GetGalleryResponse>, Error, AxiosResponse<GetGalleryResponse>>,
  ) => {
    const query = useQuery({
      queryKey: ['gallery', params],
      queryFn: () => galleryServices.getGallery(params),
      ...options,
    });
    return { ...query };
  },
};
