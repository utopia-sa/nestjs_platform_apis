export class PaginationResponseDto<T> {
  data: T[];
  totalCount: number;
  countPerPage: number;
  page: number;

  constructor(
    data: T[],
    totalCount: number,
    countPerPage: number,
    page: number,
  ) {
    this.data = data;
    this.totalCount = totalCount;
    this.countPerPage = countPerPage;
    this.page = page;
  }
}
