import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { SprintService } from './sprint.service';
import { CreateSprintDto, SprintResponseDto } from './sprint.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('sprints')
@ApiBearerAuth()
@Controller('sprints')
export class SprintController {
  constructor(private readonly sprintService: SprintService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new sprint' })
  @ApiResponse({ status: 201, description: 'Sprint successfully created.', type: SprintResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createSprintDto: CreateSprintDto,
    @CurrentUser() user: any,
  ) {
    return this.sprintService.create(createSprintDto, user.id);
  }

  @Get()
  @ApiOperation({ summary: 'List all sprints for the user' })
  @ApiResponse({ status: 200, description: 'List of sprints.', type: [SprintResponseDto] })
  async findAll(@CurrentUser() user: any) {
    return this.sprintService.findAll(user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get sprint details' })
  @ApiResponse({ status: 200, description: 'Sprint details.', type: SprintResponseDto })
  @ApiResponse({ status: 404, description: 'Sprint not found.' })
  async findOne(@Param('id') id: string, @CurrentUser() user: any) {
    return this.sprintService.findOne(id, user.id);
  }
}
