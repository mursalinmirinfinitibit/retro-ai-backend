import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AnalyzeSprintDto {
  @ApiProperty({ description: 'The ID of the sprint to analyze', example: 'sprint-123' })
  @IsNotEmpty()
  @IsString()
  sprintId: string;
}

export class InsightDto {
  @ApiProperty({ description: 'Category of the insight' })
  category: string;

  @ApiProperty({ description: 'Summary of the insight' })
  summary: string;

  @ApiPropertyOptional({ description: 'Actionable suggestion' })
  suggestion?: string;
}

export class AnalyzeResponseDto {
  @ApiProperty({ description: 'The ID of the analyzed sprint' })
  sprintId: string;

  @ApiProperty({ description: 'List of insights', type: [InsightDto] })
  insights: InsightDto[];
}
