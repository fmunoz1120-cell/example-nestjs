import { IsNotEmpty, IsString } from "class-validator";
import { CommonDto } from "src/common/dto/audit.dto";

export class LoginDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre de usuario es obligatorio' })
  username: string;

  @IsString()
  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  password: string;
}