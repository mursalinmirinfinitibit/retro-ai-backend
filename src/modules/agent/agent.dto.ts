import { IsString, IsNotEmpty } from 'class-validator';

export class AnalyzeSprintDto {
  @IsNotEmpty()
  @IsString()
  sprintId: string;
}

export class InsightDto {
  category: string;
  summary: string;
  suggestion?: string;
}

export class AnalyzeResponseDto {
  sprintId: string;
  insights: InsightDto[];
}
