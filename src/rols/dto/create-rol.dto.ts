import { CommonDto } from "../../common/dto/audit.dto";

export class CreateRolDto extends CommonDto {
  name!: string;
  description?: string;
}
