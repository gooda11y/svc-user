import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.TCP,
    options: {
      host: '0.0.0.0',
      port: 8876,
    },
  });

  const config = new DocumentBuilder()
    .setTitle('Employee API') // API 문서 제목
    .setDescription('사원 정보 관리 API') // 설명
    .setVersion('1.0') // 버전
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document); // /api-docs 경로에 문서 제공

  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  const port = configService.get<number>('PORT', 3300);

  await app.startAllMicroservices();
  await app.listen(port, '0.0.0.0');

  console.log(`Employee 서비스 실행중 !! - http://localhost:${port}`);
  console.log(`Swagger - http://localhost:${port}/api-docs`);
}

bootstrap();
