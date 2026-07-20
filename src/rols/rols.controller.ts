import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { RolsService } from './rols.service';
import { CreateRolDto } from './dto/create-rol.dto';

@Controller('rols')
export class RolsController {
  constructor(private readonly rolsService: RolsService) {}

  @Get()
  async findAll() {
    return this.rolsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.rolsService.findOne(id);
  }

  @Post()
  async create(@Body() dto: CreateRolDto) {
    return this.rolsService.create(dto);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: Partial<CreateRolDto>) {
    return this.rolsService.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.rolsService.remove(id);
  }
}
