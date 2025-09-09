import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Employee API') // API 문서 제목
    .setDescription('사원 정보 관리 API') // 설명
    .setVersion('1.0') // 버전
    .addTag('employees') // 태그 추가
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document); // /api-docs 경로에 문서 제공

  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  await app.listen(3000, '0.0.0.0');

  console.log('Employee 서비스 실행중 !! - http://localhost:3300');
  console.log('Swagger - http://localhost:3300/api-docs');
}

bootstrap();
