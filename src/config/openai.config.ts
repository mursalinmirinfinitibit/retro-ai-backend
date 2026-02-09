import { registerAs } from '@nestjs/config';

export default registerAs('openai', () => ({
  apiKey: process.env.OPEN_AI_API_KEY || '',
  apiUrl: process.env.OPEN_AI_API_URL || 'https://api.openai.com/v1',
}));
