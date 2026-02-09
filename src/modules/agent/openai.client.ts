import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface OpenAIRequest {
  prompt: string;
  context?: any;
}

export interface OpenAIResponse {
  insights: Array<{
    category: string;
    summary: string;
    suggestion?: string;
  }>;
}

@Injectable()
export class OpenAIClient {
  private apiKey: string;
  private apiUrl: string;

  constructor(private configService: ConfigService) {
    this.apiKey = this.configService.get<string>('openai.apiKey') || '';
    this.apiUrl =
      this.configService.get<string>('openai.apiUrl') ||
      'https://api.openai.com/v1';
  }

  async generateInsights(request: OpenAIRequest): Promise<OpenAIResponse> {
    // If no API key is configured, return mock insights
    if (!this.apiKey) {
      return this.generateMockInsights(request);
    }

    try {
      const response = await fetch(`${this.apiUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: `You are an expert Agile coach analyzing sprint retrospectives. 
              Analyze the provided data and return a JSON object with a single key 'insights' containing an array of insight objects.
              Each insight object must have 'category', 'summary', and optional 'suggestion' fields.
              Do not include any other text or markdown formatting.`,
            },
            {
              role: 'user',
              content: request.prompt,
            },
          ],
          response_format: { type: 'json_object' },
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices[0].message.content;
      return JSON.parse(content) as OpenAIResponse;
    } catch (error) {
      console.error('Error calling OpenAI API:', error);
      // Fallback to mock insights on error
      return this.generateMockInsights(request);
    }
  }

  private generateMockInsights(request: OpenAIRequest): OpenAIResponse {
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
