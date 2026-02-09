import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class InsightResponseDto {
  @ApiProperty({ description: 'The unique identifier of the insight' })
  id: string;

  @ApiProperty({ description: 'The ID of the sprint' })
  sprintId: string;

  @ApiProperty({ description: 'Category of the insight' })
  category: string;

  @ApiProperty({ description: 'Summary of the insight' })
  summary: string;

  @ApiPropertyOptional({ description: 'Actionable suggestion' })
  suggestion?: string;

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: Date;
}

export class AnalyticsResponseDto {
  @ApiProperty({ description: 'The ID of the analyzed sprint' })
  sprintId: string;

  @ApiProperty({ description: 'List of insights', type: [InsightResponseDto] })
  insights: InsightResponseDto[];

  @ApiProperty({ description: 'Total number of insights' })
  totalInsights: number;
}
