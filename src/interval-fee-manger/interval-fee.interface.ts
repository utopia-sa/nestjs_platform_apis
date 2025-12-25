export type IdType = string | undefined;
export interface IntervalFeeBase {
  id?: IdType;
  fromWeeks?: number;
  toWeeks?: number;
  amount?: number;
  currency?: { id: string };
  deletedDate?: Date;
  // Add additional fields as needed
}
