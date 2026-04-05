import { Column } from 'typeorm';

/**
 * An embedded entity to handle prices in both foreign currency and SAR.
 * It provides fields for unit price and total price (multiplied by duration/quantity).
 */
export class MoneyDetail {
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
    comment: 'The unit price in the original foreign currency',
  })
  foreignAmount: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
    comment: 'The unit price converted to SAR (Saudi Arabian Riyal)',
  })
  sarAmount: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
    comment: 'The total price (multiplied by duration/quantity) in foreign currency',
  })
  totalForeignAmount: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
    comment: 'The total price (multiplied by duration/quantity) converted to SAR',
  })
  totalSarAmount: number;
}

/**
 * An embedded entity for discount details.
 */
export class DiscountDetail {
  @Column({
    type: 'decimal',
    precision: 5,
    scale: 2,
    default: 0,
    comment: 'The discount percentage',
  })
  percentage: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
    comment: 'The discount amount in foreign currency',
  })
  foreignAmount: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
    comment: 'The discount amount in SAR',
  })
  sarAmount: number;
}

/**
 * An embedded entity for institute discount details (includes ID).
 */
export class InstituteDiscountDetail extends DiscountDetail {
  @Column({
    nullable: true,
    comment: 'The ID of the DiscountBranchEntity associated with this discount',
  })
  discountId?: string;
}
