import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreatePostDto {
  @IsNotEmpty({ message: 'O título é obrigatório' })
  @IsString({ message: 'O título deve ser uma string' })
  title!: string;

  @IsNotEmpty({ message: 'O conteúdo é obrigatório' })
  @IsString({ message: 'O conteúdo deve ser uma string' })
  content!: string;

  @IsOptional()
  @IsBoolean({ message: 'published deve ser um boolean' })
  published?: boolean;

  @IsNotEmpty({ message: 'O authorId é obrigatório' })
  @IsNumber({}, { message: 'authorId deve ser um número' })
  authorId!: number;
}
