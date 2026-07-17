import { Type } from "class-transformer";
import { IsDate, IsOptional, IsUUID } from "class-validator";
import { CommonDto } from "../../common/dto/audit.dto";

export class CreatePersonWorkareaDto extends CommonDto {
  @IsUUID()
  person_id!: string;

  @IsUUID()
  workarea_id!: string;

  @IsDate({ message: 'La fecha debe tener un formato válido' })
  @Type(() => Date) // Convierte el string del JSON a un objeto
  start_date!: Date; // YYYY-MM-DD
  
  @IsOptional()
  @IsDate()
  @Type(() => Date) // Convierte el string del JSON a un objeto
  end_date?: Date; // YYYY-MM-DD or null
}
