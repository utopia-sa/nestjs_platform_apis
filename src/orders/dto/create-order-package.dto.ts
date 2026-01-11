import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsUUID } from 'class-validator';

export class CreatePackageOrderDto {
  @ApiProperty({ nullable: false })
  @IsUUID()
  packageId: string;

  @ApiProperty()
  @IsNumber()
  totalPrice: number;
}
