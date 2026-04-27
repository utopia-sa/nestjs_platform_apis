import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export enum AgentStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export class CreateAgentDto {
  @ApiProperty({ example: 'agent@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ example: '01000000000' })
  @IsString()
  @IsOptional()
  phone?: string;

  @ApiProperty({ example: 'Software Engineer' })
  @IsString()
  @IsOptional()
  jobTitle?: string;

  @ApiProperty({ example: 'Main Office' })
  @IsString()
  @IsOptional()
  office?: string;

  @ApiProperty({ enum: AgentStatus, example: AgentStatus.ACTIVE })
  @IsEnum(AgentStatus)
  @IsOptional()
  status?: AgentStatus;
}
