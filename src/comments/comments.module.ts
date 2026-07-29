import { Module } from '@nestjs/common';
import { CommentsController } from './comments.controller';
import { CommentsService } from './comments.service';
import { CaptchaModule } from 'src/captcha/captcha.module';

@Module({
  imports: [CaptchaModule],
  controllers: [CommentsController],
  providers: [CommentsService],
})
export class CommentsModule {}
