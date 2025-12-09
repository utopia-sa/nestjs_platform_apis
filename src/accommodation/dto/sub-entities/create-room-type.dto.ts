import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateRoomTypeDto {
  @ApiProperty({
    example: 'Single',
    description: 'Name of the room type (e.g., None, Shared, Single)',
  })
  @IsString()
  name: string;

  @ApiProperty({ example: 'فردي', description: 'Arabic name of the room type' })
  @IsString()
  name_ar: string;

  @ApiProperty({
    example: 'A room for one person.',
    description: 'Description of the room type',
  })
  @IsString()
  description: string;

  @ApiProperty({
    example: 'غرفة لشخص واحد.',
    description: 'Arabic description of the room type',
  })
  @IsString()
  description_ar: string;
}
