import { IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';

export class CommonDto {
  @IsOptional()
  @IsNumber()
  status?: number;

  @IsUUID()
  creation_user!: string;

  @IsOptional()
  @IsUUID()
  modification_user?: string;

  /*   @IsOptional()
  @IsString()
  creation_date?: Timestamp; */

  /*   @IsOptional()
  @IsString()
  modification_date?: string; */
}
