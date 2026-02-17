import { CommonDto } from "src/common/dto/audit.dto";

export class CreateRolDto extends CommonDto {
  name: string;
  description?: string;
}
