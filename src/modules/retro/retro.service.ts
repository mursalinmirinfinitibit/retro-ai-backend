import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateRetroItemDto, RetroItemResponseDto } from './retro.dto';

@Injectable()
export class RetroService {
  constructor(private prisma: PrismaService) {}

  async create(
    createRetroItemDto: CreateRetroItemDto,
    userId: string,
  ): Promise<RetroItemResponseDto> {
    // Verify sprint exists and user has access
    const sprint = await this.prisma.sprint.findUnique({
      where: { id: createRetroItemDto.sprintId },
      include: {
        team: {
          include: {
            members: {
              where: { userId },
            },
          },
        },
      },
    });

    if (!sprint) {
      throw new NotFoundException('Sprint not found');
    }

    if (sprint.team.members.length === 0) {
      throw new ForbiddenException(
        'You are not authorized to add items to this sprint',
      );
    }

    // Create retro item
    const retroItem = await this.prisma.retroItem.create({
      data: {
        sprintId: createRetroItemDto.sprintId,
        type: createRetroItemDto.type,
        text: createRetroItemDto.text,
      },
    });

    return retroItem;
  }

  async findBySprint(
    sprintId: string,
    userId: string,
  ): Promise<RetroItemResponseDto[]> {
    // Verify sprint exists and user has access
    const sprint = await this.prisma.sprint.findUnique({
      where: { id: sprintId },
      include: {
        team: {
          include: {
            members: {
              where: { userId },
            },
          },
        },
      },
    });

    if (!sprint) {
      throw new NotFoundException('Sprint not found');
    }

    if (sprint.team.members.length === 0) {
      throw new ForbiddenException(
        'You are not authorized to view items for this sprint',
      );
    }

    // Get retro items
    const retroItems = await this.prisma.retroItem.findMany({
      where: { sprintId },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return retroItems;
  }
}
