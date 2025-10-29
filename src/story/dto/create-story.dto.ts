import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUrl,
  Max,
  Min,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStoryDto {
  @ApiProperty({ description: 'The review text' })
  @IsString()
  @IsNotEmpty()
  review: string;

  @ApiProperty({
    description: 'Score given to the story (0 to 5)',
    minimum: 0,
    maximum: 5,
  })
  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  @Max(5)
  score: number;
}
