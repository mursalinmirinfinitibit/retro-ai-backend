import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AgentController } from './agent.controller';
import { AgentService } from './agent.service';
import { OpenAIClient } from './openai.client';
import { PrismaService } from '../../database/prisma.service';

@Module({
  imports: [ConfigModule],
  controllers: [AgentController],
  providers: [AgentService, OpenAIClient, PrismaService],
  exports: [AgentService],
})
export class AgentModule {}
