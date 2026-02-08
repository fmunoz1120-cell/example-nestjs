import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { PersonsModule } from './persons/persons.module';
import { WorkareaModule } from './workarea/workarea.module';

@Module({
  imports: [UsersModule, PersonsModule, WorkareaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
