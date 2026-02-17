import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rol } from './rol.entity';
import { CreateRolDto } from './dto/create-rol.dto';

@Injectable()
export class RolsService {
  constructor(
    @InjectRepository(Rol)
    private readonly repo: Repository<Rol>,
  ) {}

  findAll() {
    return this.repo.find({ where: { status: 1 } });
  }

  findOne(id: string) {
    return this.repo.findOneBy({ id });
  }

  create(dto: CreateRolDto) {
    const rol = this.repo.create(dto as any);
    return this.repo.save(rol);
  }

  async update(id: string, dto: Partial<CreateRolDto>) {
    await this.repo.update(id, dto as any);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.repo.update(id, { status: 0 } as any);
    return this.findOne(id);
  }
}
