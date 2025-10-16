import { IsInt, Min } from 'class-validator';

export class CreateDurationDto {
  @IsInt()
  @Min(0)
  fromWeeks: number;

  @IsInt()
  @Min(0)
  toWeeks: number;
}
