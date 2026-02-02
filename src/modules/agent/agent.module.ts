import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AgentController } from './agent.controller';
import { AgentService } from './agent.service';
import { GraphbitClient } from './agent.client';
import { PrismaService } from '../../database/prisma.service';

@Module({
  imports: [ConfigModule],
  controllers: [AgentController],
  providers: [AgentService, GraphbitClient, PrismaService],
  exports: [AgentService],
})
export class AgentModule {}
