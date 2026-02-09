import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsOptional,
} from 'class-validator';

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSprintDto {
  @ApiProperty({ description: 'The name of the sprint', example: 'Sprint 1' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ description: 'The start date of the sprint', example: '2024-01-01T00:00:00Z' })
  @IsNotEmpty()
  @IsDateString()
  startDate: string;

  @ApiProperty({ description: 'The end date of the sprint', example: '2024-01-14T23:59:59Z' })
  @IsNotEmpty()
  @IsDateString()
  endDate: string;

  @ApiProperty({ description: 'The ID of the team', example: 'team-123' })
  @IsNotEmpty()
  @IsString()
  teamId: string;
}

export class SprintResponseDto {
  @ApiProperty({ description: 'The unique identifier of the sprint' })
  id: string;

  @ApiProperty({ description: 'The name of the sprint' })
  name: string;

  @ApiProperty({ description: 'The start date of the sprint' })
  startDate: Date;

  @ApiProperty({ description: 'The end date of the sprint' })
  endDate: Date;

  @ApiProperty({ description: 'The ID of the team' })
  teamId: string;

  @ApiPropertyOptional({ description: 'Creation timestamp' })
  createdAt?: Date;
}
