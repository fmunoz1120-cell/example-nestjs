import { Type } from 'class-transformer';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CommonDto } from '../../common/dto/audit.dto';
import { CreateUserDto } from '../../users/dto/create-user.dto';

export class CreatePersonDto extends CommonDto {
  @IsString()
  @IsNotEmpty({ message: 'El documento de la persona es obligatorio' })
  document!: string;
  @IsString()
  @IsNotEmpty({ message: 'El nombre de la persona es obligatorio' })
  first_name!: string;
  @IsString()
  @IsNotEmpty({ message: 'El apellido de la persona es obligatorio' })
  last_name!: string;
  @IsEmail(
    {},
    { message: 'El formato de correo electrónico de la persona es inválido' },
  )
  @IsNotEmpty({ message: 'El correo electrónico de la persona es obligatorio' })
  email!: string;

  /*@IsOptional()
  @IsString()
  user_id?: string;*/
  @IsString()
  @IsNotEmpty({ message: 'El género de la persona es obligatorio' })
  gender_id!: string;

  @ValidateNested() // Activa la validación del objeto interno
  @Type(() => CreateUserDto) // Transforma el JSON a la clase para validar
  user!: CreateUserDto;
}
