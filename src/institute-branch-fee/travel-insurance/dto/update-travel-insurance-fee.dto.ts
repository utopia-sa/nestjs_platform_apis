import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsOptional, IsUUID } from 'class-validator';
import { CreateTravelInsuranceFeeDto } from './create-travel-insurance-fee.dto';

// import { CreateInstituteBranchDto } from './create-institute-branch.dto';

export class UpdateTravelInsuranceFeeDto extends PartialType(
  CreateTravelInsuranceFeeDto,
) {
  @IsUUID()
  @IsOptional()
  @ApiProperty({
    example: '529693fb-2d5f-456c-b47c-7499af72812b',
    description: 'travel insurance fee id',
  })
  id?: string;
}
