import { CommonDto } from '../../common/dto/audit.dto';

export class CreateUserRolDto extends CommonDto {
  user_id!: string;
  rol_id!: string;
}
