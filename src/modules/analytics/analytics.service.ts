import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { AnalyticsResponseDto, InsightResponseDto } from './analytics.dto';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getInsights(
    sprintId: string,
    userId: string,
  ): Promise<AnalyticsResponseDto> {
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
        insights: {
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    if (!sprint) {
      throw new NotFoundException('Sprint not found');
    }

    if (sprint.team.members.length === 0) {
      throw new ForbiddenException(
        'You are not authorized to view insights for this sprint',
      );
    }

    return {
      sprintId: sprint.id,
      insights: sprint.insights.map((insight) => ({
        id: insight.id,
        sprintId: insight.sprintId,
        category: insight.category,
        summary: insight.summary,
        suggestion: insight.suggestion || undefined,
        createdAt: insight.createdAt,
      })),
      totalInsights: sprint.insights.length,
    };
  }
}
