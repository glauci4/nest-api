import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @IsNotEmpty({ message: 'O email é obrigatório!' })
  @IsEmail({}, { message: 'Endereço de email inválido' })
  email!: string;

  @IsOptional()
  @IsString({ message: 'O nome deve ser uma string' })
  @MaxLength(120, { message: 'O nome deve ter no máximo 120 caracteres' })
  name?: string;

  @IsNotEmpty({ message: 'A senha é obrigatória!' })
  @MaxLength(255, { message: 'A senha deve ter no máximo 255 caracteres' })
  @MinLength(6, { message: 'A senha deve ter pelo menos 6 caracteres' })
  password!: string;
}
