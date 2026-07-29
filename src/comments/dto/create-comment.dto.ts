import {
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  MinLength,
} from 'class-validator';

export class CreateCommentDto {
  @Matches(/^[a-zA-Z0-9]+$/, {
    message: 'User name must contain only latin letters and numbers',
  })
  userName: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsUrl()
  homePage?: string;

  @MinLength(1)
  @IsString()
  text: string;

  @IsOptional()
  @IsInt()
  parentId?: number;

  @IsString()
  captchaId: string;

  @IsString()
  captchaText: string;
}
