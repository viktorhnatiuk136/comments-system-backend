import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CommentsModule } from './comments/comments.module';
import { PrismaModule } from './prisma/prisma.module';
import { CaptchaModule } from './captcha/captcha.module';

@Module({
  imports: [PrismaModule, CommentsModule, CaptchaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
