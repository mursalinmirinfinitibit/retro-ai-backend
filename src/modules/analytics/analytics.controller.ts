import { Controller, Get, Param } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('insights/:sprintId')
  async getInsights(
    @Param('sprintId') sprintId: string,
    @CurrentUser() user: any,
  ) {
    return this.analyticsService.getInsights(sprintId, user.id);
  }
}
