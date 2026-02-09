import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AgentService } from './agent.service';
import { AnalyzeSprintDto, AnalyzeResponseDto } from './agent.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('agent')
@ApiBearerAuth()
@Controller('agent')
export class AgentController {
  constructor(private readonly agentService: AgentService) {}

  @Post('analyze')
  @ApiOperation({ summary: 'Analyze a sprint using AI' })
  @ApiResponse({ status: 200, description: 'Analysis results.', type: AnalyzeResponseDto })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  @ApiResponse({ status: 404, description: 'Sprint not found.' })
  @HttpCode(HttpStatus.OK)
  async analyze(
    @Body() analyzeDto: AnalyzeSprintDto,
    @CurrentUser() user: any,
  ) {
    return this.agentService.analyzeSprint(analyzeDto, user.id);
  }
}
