import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      service: 'Retro-AI Backend',
      timestamp: new Date().toISOString(),
    };
  }
}
