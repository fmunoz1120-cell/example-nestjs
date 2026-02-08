import { Injectable } from '@nestjs/common';
import { CreateWorkareaDto } from './dto/create-workarea.dto';

@Injectable()
export class WorkareaService {
  private items: any[] = [];

  findAll() {
    return this.items;
  }

  create(dto: CreateWorkareaDto) {
    const item = { id: this.items.length + 1, ...dto };
    this.items.push(item);
    return item;
  }
}
