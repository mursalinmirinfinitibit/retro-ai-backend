import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { OpenAIClient } from './openai.client';
import { AnalyzeSprintDto, AnalyzeResponseDto } from './agent.dto';

@Injectable()
export class AgentService {
  constructor(
    private prisma: PrismaService,
    private openaiClient: OpenAIClient,
  ) {}

  async analyzeSprint(
    analyzeDto: AnalyzeSprintDto,
    userId: string,
  ): Promise<AnalyzeResponseDto> {
    // Verify sprint exists and user has access
    const sprint = await this.prisma.sprint.findUnique({
      where: { id: analyzeDto.sprintId },
      include: {
        team: {
          include: {
            members: {
              where: { userId },
            },
          },
        },
        retroItems: true,
      },
    });

    if (!sprint) {
      throw new NotFoundException('Sprint not found');
    }

    if (sprint.team.members.length === 0) {
      throw new ForbiddenException(
        'You are not authorized to analyze this sprint',
      );
    }

    // Prepare context for AI analysis
    const context = {
      sprintName: sprint.name,
      startDate: sprint.startDate,
      endDate: sprint.endDate,
      retroItems: sprint.retroItems.map((item) => ({
        type: item.type,
        text: item.text,
      })),
    };

    // Generate prompt
    const prompt = `Analyze the following sprint retrospective data and provide insights:

Sprint: ${sprint.name}
Period: ${sprint.startDate.toISOString()} to ${sprint.endDate.toISOString()}

Retrospective Items:
${sprint.retroItems
  .map((item) => `- [${item.type}] ${item.text}`)
  .join('\n')}

Please provide insights categorized by themes such as Communication, Planning, Tools, Process, and Teamwork.`;

    // Call OpenAI API
    const response = await this.openaiClient.generateInsights({
      prompt,
      context,
    });

    // Save insights to database
    const savedInsights = await Promise.all(
      response.insights.map((insight) =>
        this.prisma.insight.create({
          data: {
            sprintId: analyzeDto.sprintId,
            category: insight.category,
            summary: insight.summary,
            suggestion: insight.suggestion,
          },
        }),
      ),
    );

    return {
      sprintId: analyzeDto.sprintId,
      insights: savedInsights.map((insight) => ({
        category: insight.category,
        summary: insight.summary,
        suggestion: insight.suggestion || undefined,
      })),
    };
  }
}
