import { Injectable } from '@nestjs/common';
import * as svgCaptcha from 'svg-captcha';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CaptchaService {
  private captchaStore = new Map<string, string>();

  generateCaptcha() {
    const captcha = svgCaptcha.create({
      size: 5,
      noise: 2,
      color: true,
    });

    const captchaId = uuidv4();

    this.captchaStore.set(captchaId, captcha.text.toLowerCase());

    return {
      captchaId,
      image: captcha.data,
    };
  }

  validateCaptcha(captchaId: string, captchaText: string): boolean {
    const storedText = this.captchaStore.get(captchaId);

    if (!storedText) {
      return false;
    }

    const isValid = storedText === captchaText.toLowerCase();

    if (isValid) {
      this.captchaStore.delete(captchaId);
    }

    return isValid;
  }
}
