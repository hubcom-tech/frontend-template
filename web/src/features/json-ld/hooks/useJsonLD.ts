import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { AxiosResponse } from "axios";
import { JsonLD } from "../types";
import { jsonldService } from "../services/jsonldService";

export const jsonldHooks = {
  useGetJsonLD: (options?: UseQueryOptions<AxiosResponse<JsonLD>, Error, AxiosResponse<JsonLD>>) => {
   const query = useQuery({
      queryKey: ['json-ld'],
      queryFn: () => jsonldService.getJsonLD(),
      ...options,
    });
    return { ...query };
  }
}