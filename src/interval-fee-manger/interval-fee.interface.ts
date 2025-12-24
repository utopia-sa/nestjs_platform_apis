export interface IntervalFeeLike {
  id?: string;
  fromWeeks: number;
  toWeeks: number;
  amount: number;
  [key: string]: any;
}
