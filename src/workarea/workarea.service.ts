import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkArea } from './workarea.entity';
import { CreateWorkareaDto } from './dto/create-workarea.dto';

@Injectable()
export class WorkareaService {
  constructor(
    @InjectRepository(WorkArea)
    private readonly repo: Repository<WorkArea>,
  ) {}

  findAll() {
    return this.repo.find({ where: { status: 1 } });
  }

  findOne(id: string) {
    return this.repo.findOneBy({ id });
  }

  create(dto: CreateWorkareaDto) {
    const w = this.repo.create(dto as any);
    return this.repo.save(w);
  }

  async update(id: string, dto: Partial<CreateWorkareaDto>) {
    await this.repo.update(id, dto as any);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.repo.update(id, { status: 0 } as any);
    return this.findOne(id);
  }
}
