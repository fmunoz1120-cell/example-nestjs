import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { CommonDto } from '../../common/dto/audit.dto';

export class CreateCatalogValueDto extends CommonDto {
  @IsString()
  @IsNotEmpty({ message: 'El código del valor del catálogo es obligatorio' })
  code!: string;
  
  @IsString()
  @IsNotEmpty({ message: 'El nombre del valor del catálogo es obligatorio' })
  name!: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsNotEmpty({ message: 'El ID del tipo de catálogo es obligatorio' })
  catalog_type_id!: string;
}
