import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AdopcionModule } from './adopcion/adopcion.module';

@Module({
  imports: [AdopcionModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
