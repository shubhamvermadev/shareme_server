import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ChatModule } from './chat/chat.module';
import { SessionModule } from './session/session.module';
import { ModelModule } from './model/model.module';
import { FileServiceModule } from './file-service/file-service.module';

@Module({
  imports: [AuthModule, ModelModule, SessionModule, ChatModule, FileServiceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
