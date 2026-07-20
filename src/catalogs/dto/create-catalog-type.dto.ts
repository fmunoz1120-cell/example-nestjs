import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { CommonDto } from '../../common/dto/audit.dto';

export class CreateCatalogTypeDto extends CommonDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del tipo de catálogo es obligatorio' })
  name!: string;

  @IsString()
  @IsOptional()
  description?: string;
}
