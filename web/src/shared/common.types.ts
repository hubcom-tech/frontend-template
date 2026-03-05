export interface BaseRequest {
  PageIndex?: number;
  PageSize?: number;
  SearchTerm?: string;
  SortExpression?: string;
}

export interface BaseResponse<T> {
  data: T;
  meta?: {
    PageIndex: number;
    PageSize: number;
    TotalCount: number;
    TotalPages: number;
  };
}
