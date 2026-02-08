import { Module } from '@nestjs/common';
import { WorkareaService } from './workarea.service';
import { WorkareaController } from './workarea.controller';

@Module({
  controllers: [WorkareaController],
  providers: [WorkareaService],
})
export class WorkareaModule {}
