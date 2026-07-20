import { CommonDto } from '../../common/dto/audit.dto';

export class CreateWorkareaDto extends CommonDto {
  name!: string;
  description?: string;
}
