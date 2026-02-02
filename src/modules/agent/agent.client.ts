import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface GraphbitRequest {
  prompt: string;
  context?: any;
}

export interface GraphbitResponse {
  insights: Array<{
    category: string;
    summary: string;
    suggestion?: string;
  }>;
}

@Injectable()
export class GraphbitClient {
  private apiKey: string;
  private apiUrl: string;

  constructor(private configService: ConfigService) {
    this.apiKey = this.configService.get<string>('graphbit.apiKey') || '';
    this.apiUrl =
      this.configService.get<string>('graphbit.apiUrl') ||
      'https://api.graphbit.ai';
  }

  async generateInsights(request: GraphbitRequest): Promise<GraphbitResponse> {
    // If no API key is configured, return mock insights
    if (!this.apiKey) {
      return this.generateMockInsights(request);
    }

    try {
      const response = await fetch(`${this.apiUrl}/v1/insights`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error(`Graphbit API error: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error calling Graphbit API:', error);
      // Fallback to mock insights on error
      return this.generateMockInsights(request);
    }
  }

  private generateMockInsights(request: GraphbitRequest): GraphbitResponse {
    // Generate mock insights based on retro items
    const retroItems = request.context?.retroItems || [];

    const insights = [
      {
        category: 'Communication',
        summary:
          'Team communication patterns show positive engagement in retrospectives.',
        suggestion:
          'Consider implementing weekly sync meetings to maintain momentum.',
      },
      {
        category: 'Process',
        summary: `${retroItems.length} retrospective items were collected for analysis.`,
        suggestion:
          'Review action items from previous sprints to track progress.',
      },
    ];

    return { insights };
  }
}
