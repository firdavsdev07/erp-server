import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DataSource } from 'typeorm';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Reflector } from '@nestjs/core';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  const config = new DocumentBuilder()
    .setTitle('ERP System API')
    .setDescription(
      'API documentation for ERP management system - Users, Groups, Tasks, Lessons, and Submissions',
    )
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  const ds = app.get(DataSource);
  console.log('DB initialized:', ds.isInitialized);

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.info(`Server running: http://localhost:${port}`);
  console.info(`Swagger docs: http://localhost:${port}/docs`);
}
bootstrap();
