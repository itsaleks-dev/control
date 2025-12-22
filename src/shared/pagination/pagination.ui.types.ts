export type PaginationItem =
  | { type: "page"; page: number; active: boolean }
  | { type: "ellipsis" }
  | { type: "prev"; disabled: boolean }
  | { type: "next"; disabled: boolean };

export type PaginationUIProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
};
