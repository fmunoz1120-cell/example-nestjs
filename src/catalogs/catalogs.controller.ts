import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { CatalogsService } from './catalogs.service';
import { CreateCatalogTypeDto } from './dto/create-catalog-type.dto';
import { CreateCatalogValueDto } from './dto/create-catalog-value.dto';

@Controller('catalogs')
export class CatalogsController {
  constructor(private readonly catalogsService: CatalogsService) {}

  @Get('types')
  findAllTypes() {
    return this.catalogsService.findAllCatalogTypes();
  }

  @Get('types/:id')
  findOneType(@Param('id') id: string) {
    return this.catalogsService.findOneCatalogType(id);
  }

  @Post('types')
  createType(@Body() dto: CreateCatalogTypeDto) {
    return this.catalogsService.createCatalogType(dto);
  }

  @Put('types/:id')
  updateType(
    @Param('id') id: string,
    @Body() dto: Partial<CreateCatalogTypeDto>,
  ) {
    return this.catalogsService.updateCatalogType(id, dto);
  }

  @Delete('types/:id')
  removeType(@Param('id') id: string) {
    return this.catalogsService.removeCatalogType(id);
  }

  @Get('values/type/:typeId')
  findAllValuesByType(@Param('typeId') typeId: string) {
    return this.catalogsService.findAllCatalogValuesByType(typeId);
  }

  @Get('values/:id')
  findOneValue(@Param('id') id: string) {
    return this.catalogsService.findOneCatalogValue(id);
  }

  @Post('values')
  createValue(@Body() dto: CreateCatalogValueDto) {
    return this.catalogsService.createCatalogValue(dto);
  }

  @Put('values/:id')
  updateValue(
    @Param('id') id: string,
    @Body() dto: Partial<CreateCatalogValueDto>,
  ) {
    return this.catalogsService.updateCatalogValue(id, dto);
  }

  @Delete('values/:id')
  removeValue(@Param('id') id: string) {
    return this.catalogsService.removeCatalogValue(id);
  }
}
