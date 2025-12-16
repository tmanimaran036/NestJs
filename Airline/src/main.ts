import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
  );

  // swagger
  const config = new DocumentBuilder()
    .setTitle('Airline api')
    .setDescription('set of end points for airline service')
    .setVersion('1.0')
    .addTag('online flight ticket booking')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('airline',app,document);

  await app.listen(process.env.PORT ?? 4000);
  console.log('server on port :4000');
}
bootstrap();
