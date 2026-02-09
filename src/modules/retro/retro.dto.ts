import { IsString, IsNotEmpty, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { RETRO_ITEM_TYPES } from '../../shared/constants';

export class CreateRetroItemDto {
  @ApiProperty({ description: 'The ID of the sprint', example: 'sprint-123' })
  @IsNotEmpty()
  @IsString()
  sprintId: string;

  @ApiProperty({ 
    description: 'The type of retro item', 
    enum: [RETRO_ITEM_TYPES.WENT_WELL, RETRO_ITEM_TYPES.TO_IMPROVE, RETRO_ITEM_TYPES.ACTION_ITEM],
    example: RETRO_ITEM_TYPES.WENT_WELL 
  })
  @IsNotEmpty()
  @IsString()
  @IsIn([
    RETRO_ITEM_TYPES.WENT_WELL,
    RETRO_ITEM_TYPES.TO_IMPROVE,
    RETRO_ITEM_TYPES.ACTION_ITEM,
  ])
  type: string;

  @ApiProperty({ description: 'The content of the retro item', example: 'We deployed on time!' })
  @IsNotEmpty()
  @IsString()
  text: string;
}

export class RetroItemResponseDto {
  @ApiProperty({ description: 'The unique identifier of the item' })
  id: string;

  @ApiProperty({ description: 'The ID of the sprint' })
  sprintId: string;

  @ApiProperty({ description: 'The type of retro item' })
  type: string;

  @ApiProperty({ description: 'The content of the retro item' })
  text: string;

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: Date;
}
