import { Module } from '@nestjs/common';
import { AdopcionService } from './adopcion.service';
import { AdopcionController } from './adopcion.controller';

@Module({
  controllers: [AdopcionController],
  providers: [AdopcionService],
})
export class AdopcionModule {}
