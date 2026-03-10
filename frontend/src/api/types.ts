export type ApiResponse<T> = {
  data: T;
  message: string;
};

export type PageMeta = {
  page: number;
  size: number;
  total: number;
};

export type Page<T> = {
  items: T[];
  meta: PageMeta;
};
