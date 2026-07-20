import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CatalogType } from './entity/catalog-type.entity';
import { CatalogValue } from './entity/catalog-value.entity';
import { CreateCatalogTypeDto } from './dto/create-catalog-type.dto';
import { CreateCatalogValueDto } from './dto/create-catalog-value.dto';

@Injectable()
export class CatalogsService {
  constructor(
    @InjectRepository(CatalogType)
    private readonly catalogTypeRepo: Repository<CatalogType>,
    @InjectRepository(CatalogValue)
    private readonly catalogValueRepo: Repository<CatalogValue>,
  ) {}

  findAllCatalogTypes() {
    return this.catalogTypeRepo.find({ where: { status: 1 } });
  }

  findOneCatalogType(id: string) {
    return this.catalogTypeRepo.findOneBy({ id });
  }

  createCatalogType(dto: CreateCatalogTypeDto) {
    const entity = this.catalogTypeRepo.create(dto as any);
    return this.catalogTypeRepo.save(entity);
  }

  async updateCatalogType(id: string, dto: Partial<CreateCatalogTypeDto>) {
    await this.catalogTypeRepo.update(id, dto as any);
    return this.findOneCatalogType(id);
  }

  async removeCatalogType(id: string) {
    await this.catalogTypeRepo.update(id, { status: 0 } as any);
    return this.findOneCatalogType(id);
  }

  findAllCatalogValuesByType(typeId: string) {
    return this.catalogValueRepo.find({
      select: ['id', 'code', 'name'],
      where: { status: 1, catalogtype_id: typeId },
    });
  }

  findOneCatalogValue(id: string) {
    return this.catalogValueRepo.findOneBy({ id });
  }

  createCatalogValue(dto: CreateCatalogValueDto) {
    const entity = this.catalogValueRepo.create(dto as any);
    return this.catalogValueRepo.save(entity);
  }

  async updateCatalogValue(id: string, dto: Partial<CreateCatalogValueDto>) {
    await this.catalogValueRepo.update(id, dto as any);
    return this.findOneCatalogValue(id);
  }

  async removeCatalogValue(id: string) {
    await this.catalogValueRepo.update(id, { status: 0 } as any);
    return this.findOneCatalogValue(id);
  }
}
