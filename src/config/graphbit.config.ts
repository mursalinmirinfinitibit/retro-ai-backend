import { registerAs } from '@nestjs/config';

export default registerAs('graphbit', () => ({
  apiKey: process.env.GRAPHBIT_API_KEY || '',
  apiUrl: process.env.GRAPHBIT_API_URL || 'https://api.graphbit.ai',
}));
