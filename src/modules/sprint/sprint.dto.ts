import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsOptional,
} from 'class-validator';

export class CreateSprintDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsDateString()
  startDate: string;

  @IsNotEmpty()
  @IsDateString()
  endDate: string;

  @IsNotEmpty()
  @IsString()
  teamId: string;
}

export class SprintResponseDto {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  teamId: string;
  createdAt?: Date;
}
