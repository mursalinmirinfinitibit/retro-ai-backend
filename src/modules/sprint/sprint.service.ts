import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateSprintDto, SprintResponseDto } from './sprint.dto';

@Injectable()
export class SprintService {
  constructor(private prisma: PrismaService) {}

  async create(
    createSprintDto: CreateSprintDto,
    userId: string,
  ): Promise<SprintResponseDto> {
    // Verify user is member of the team
    const teamMember = await this.prisma.teamMember.findFirst({
      where: {
        userId,
        teamId: createSprintDto.teamId,
      },
    });

    if (!teamMember) {
      throw new ForbiddenException('You are not a member of this team');
    }

    // Verify team exists
    const team = await this.prisma.team.findUnique({
      where: { id: createSprintDto.teamId },
    });

    if (!team) {
      throw new NotFoundException('Team not found');
    }

    // Create sprint
    const sprint = await this.prisma.sprint.create({
      data: {
        name: createSprintDto.name,
        startDate: new Date(createSprintDto.startDate),
        endDate: new Date(createSprintDto.endDate),
        teamId: createSprintDto.teamId,
      },
    });

    return sprint;
  }

  async findAll(userId: string): Promise<SprintResponseDto[]> {
    // Get all teams user is member of
    const teamMemberships = await this.prisma.teamMember.findMany({
      where: { userId },
      select: { teamId: true },
    });

    const teamIds = teamMemberships.map((tm) => tm.teamId);

    // Get all sprints for user's teams
    const sprints = await this.prisma.sprint.findMany({
      where: {
        teamId: { in: teamIds },
      },
      orderBy: {
        startDate: 'desc',
      },
    });

    return sprints;
  }

  async findOne(id: string, userId: string): Promise<SprintResponseDto> {
    const sprint = await this.prisma.sprint.findUnique({
      where: { id },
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

    // Verify user is member of the team
    if (sprint.team.members.length === 0) {
      throw new ForbiddenException('You are not authorized to view this sprint');
    }

    return sprint;
  }
}
