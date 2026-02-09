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
import { RetroService } from './retro.service';
import { CreateRetroItemDto, RetroItemResponseDto } from './retro.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('retro')
@ApiBearerAuth()
@Controller('retro')
export class RetroController {
  constructor(private readonly retroService: RetroService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new retrospective item' })
  @ApiResponse({ status: 201, description: 'Retro item successfully created.', type: RetroItemResponseDto })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createRetroItemDto: CreateRetroItemDto,
    @CurrentUser() user: any,
  ) {
    return this.retroService.create(createRetroItemDto, user.id);
  }

  @Get(':sprintId')
  @ApiOperation({ summary: 'Get retro items for a sprint' })
  @ApiResponse({ status: 200, description: 'List of retro items.', type: [RetroItemResponseDto] })
  async findBySprint(
    @Param('sprintId') sprintId: string,
    @CurrentUser() user: any,
  ) {
    return this.retroService.findBySprint(sprintId, user.id);
  }
}
