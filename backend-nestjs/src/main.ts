import otelSDK from './tracing';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { log } from './logger';

async function bootstrap() {
  await otelSDK.start();

  const app = await NestFactory.create(AppModule, {
    logger: false,
  });

  app.enableCors({
    origin: ['http://localhost:5173'],
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['content-type', 'traceparent', 'tracestate', 'baggage'],
    exposedHeaders: ['traceparent'],
  });

  const port = Number(process.env.PORT ?? 3001);
  await app.listen(port, '0.0.0.0');
  log('info', 'backend-nestjs listening', { port });
}

bootstrap();
