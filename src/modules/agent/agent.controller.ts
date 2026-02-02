import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AgentService } from './agent.service';
import { AnalyzeSprintDto } from './agent.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@Controller('agent')
export class AgentController {
  constructor(private readonly agentService: AgentService) {}

  @Post('analyze')
  @HttpCode(HttpStatus.OK)
  async analyze(
    @Body() analyzeDto: AnalyzeSprintDto,
    @CurrentUser() user: any,
  ) {
    return this.agentService.analyzeSprint(analyzeDto, user.id);
  }
}
