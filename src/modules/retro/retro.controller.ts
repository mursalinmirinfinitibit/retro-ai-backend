import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { RetroService } from './retro.service';
import { CreateRetroItemDto } from './retro.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@Controller('retro')
export class RetroController {
  constructor(private readonly retroService: RetroService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createRetroItemDto: CreateRetroItemDto,
    @CurrentUser() user: any,
  ) {
    return this.retroService.create(createRetroItemDto, user.id);
  }

  @Get(':sprintId')
  async findBySprint(
    @Param('sprintId') sprintId: string,
    @CurrentUser() user: any,
  ) {
    return this.retroService.findBySprint(sprintId, user.id);
  }
}
