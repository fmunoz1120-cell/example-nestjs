import { IsNotEmpty, IsString } from 'class-validator';
import { CommonDto } from '../../common/dto/audit.dto';

export class CreateUserDto extends CommonDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre de usuario es obligatorio' })
  username!: string;

  @IsString()
  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  password!: string;
}
