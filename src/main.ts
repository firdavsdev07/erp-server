import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DataSource } from 'typeorm';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Reflector } from '@nestjs/core';

import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true,
  });

  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.useGlobalInterceptors(
    new TransformInterceptor(),
    new ClassSerializerInterceptor(app.get(Reflector)),
  );
  app.useGlobalFilters(new HttpExceptionFilter());

  const config = new DocumentBuilder()
    .setTitle('ERP API')
    .setDescription('The ERP system API documentation')
    .setVersion('1.0')
    .addTag('auth')
    .addTag('users')
    .addTag('groups')
    .addTag('students-groups')
    .addTag('lessons')
    .addTag('tasks')
    .addTag('task-categories')
    .addTag('task-templates')
    .addTag('submissions')
    .addTag('files')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  const ds = app.get(DataSource);
  console.log('DB initialized:', ds.isInitialized);

  await app.listen(process.env.PORT ?? 5000);
  console.info(`Server running: http://localhost:${process.env.PORT ?? 5000}`);
  console.info(`Swagger docs: http://localhost:${process.env.PORT ?? 5000}/docs`);
}
bootstrap();
