import { IsString, IsNotEmpty, IsIn } from 'class-validator';
import { RETRO_ITEM_TYPES } from '../../shared/constants';

export class CreateRetroItemDto {
  @IsNotEmpty()
  @IsString()
  sprintId: string;

  @IsNotEmpty()
  @IsString()
  @IsIn([
    RETRO_ITEM_TYPES.WENT_WELL,
    RETRO_ITEM_TYPES.TO_IMPROVE,
    RETRO_ITEM_TYPES.ACTION_ITEM,
  ])
  type: string;

  @IsNotEmpty()
  @IsString()
  text: string;
}

export class RetroItemResponseDto {
  id: string;
  sprintId: string;
  type: string;
  text: string;
  createdAt: Date;
}
