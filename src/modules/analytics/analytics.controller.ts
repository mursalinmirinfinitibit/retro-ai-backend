import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { AnalyticsResponseDto } from './analytics.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('analytics')
@ApiBearerAuth()
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('insights/:sprintId')
  @ApiOperation({ summary: 'Get AI insights for a sprint' })
  @ApiResponse({ status: 200, description: 'List of insights.', type: AnalyticsResponseDto })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @ApiResponse({ status: 404, description: 'Sprint not found.' })
  async getInsights(
    @Param('sprintId') sprintId: string,
    @CurrentUser() user: any,
  ) {
    return this.analyticsService.getInsights(sprintId, user.id);
  }
}
