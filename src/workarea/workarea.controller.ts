import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { WorkareaService } from './workarea.service';
import { CreateWorkareaDto } from './dto/create-workarea.dto';

@Controller('workarea')
export class WorkareaController {
  constructor(private readonly workareaService: WorkareaService) {}

  @Get()
  findAll() {
    return this.workareaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.workareaService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateWorkareaDto) {
    return this.workareaService.create(dto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: Partial<CreateWorkareaDto>) {
    return this.workareaService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.workareaService.remove(id);
  }
}
