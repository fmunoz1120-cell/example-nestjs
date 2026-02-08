import { Controller, Get, Post, Body } from '@nestjs/common';
import { WorkareaService } from './workarea.service';
import { CreateWorkareaDto } from './dto/create-workarea.dto';

@Controller('workarea')
export class WorkareaController {
  constructor(private readonly workareaService: WorkareaService) {}

  @Get()
  findAll() {
    return this.workareaService.findAll();
  }

  @Post()
  create(@Body() dto: CreateWorkareaDto) {
    return this.workareaService.create(dto);
  }
}
