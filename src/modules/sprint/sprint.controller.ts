import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { SprintService } from './sprint.service';
import { CreateSprintDto } from './sprint.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@Controller('sprints')
export class SprintController {
  constructor(private readonly sprintService: SprintService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createSprintDto: CreateSprintDto,
    @CurrentUser() user: any,
  ) {
    return this.sprintService.create(createSprintDto, user.id);
  }

  @Get()
  async findAll(@CurrentUser() user: any) {
    return this.sprintService.findAll(user.id);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @CurrentUser() user: any) {
    return this.sprintService.findOne(id, user.id);
  }
}
