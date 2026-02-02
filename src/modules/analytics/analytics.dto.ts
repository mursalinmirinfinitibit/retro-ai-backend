export class InsightResponseDto {
  id: string;
  sprintId: string;
  category: string;
  summary: string;
  suggestion?: string;
  createdAt: Date;
}

export class AnalyticsResponseDto {
  sprintId: string;
  insights: InsightResponseDto[];
  totalInsights: number;
}
