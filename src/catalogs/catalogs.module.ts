import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CatalogsController } from './catalogs.controller';
import { CatalogsService } from './catalogs.service';
import { CatalogType } from './entity/catalog-type.entity';
import { CatalogValue } from './entity/catalog-value.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CatalogType, CatalogValue])],
  controllers: [CatalogsController],
  providers: [CatalogsService],
})
export class CatalogsModule {}
