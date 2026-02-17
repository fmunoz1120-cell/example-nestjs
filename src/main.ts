import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { TypeOrmExceptionFilter } from './filters/typeorm-exception.filter';
import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Registro global del filtro
  app.useGlobalFilters(new TypeOrmExceptionFilter());
  app.useGlobalPipes(new ValidationPipe({
      whitelist: true, // Elimina campos que no estén en el DTO
      forbidNonWhitelisted: true, // Lanza error si hay campos extra
      transform: true, // Convierte los datos al tipo del DTO
    }));
    // Habilita CORS para que Next.js pueda comunicarse
  app.enableCors({
    origin: 'http://localhost:3000', // URL de tu Next.js
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  // Aplicar el interceptor de formato de fecha a toda la aplicación
  //app.useGlobalInterceptors(new TimezoneInterceptor());
  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
