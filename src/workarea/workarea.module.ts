import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkareaService } from './workarea.service';
import { WorkareaController } from './workarea.controller';
import { WorkArea } from './workarea.entity';

@Module({
  imports: [TypeOrmModule.forFeature([WorkArea])],
  controllers: [WorkareaController],
  providers: [WorkareaService],
})
export class WorkareaModule {}
