import { Module } from '@nestjs/common';
import { RetroController } from './retro.controller';
import { RetroService } from './retro.service';
import { PrismaService } from '../../database/prisma.service';

@Module({
  controllers: [RetroController],
  providers: [RetroService, PrismaService],
  exports: [RetroService],
})
export class RetroModule {}
