import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import detect from 'detect-port';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true
    })
  );
  app.enableCors({
    origin: 'http://localhost:5173', // React (Vite) frontend
    credentials: true
  });
  const defaultPort = 4002;
  const port = await detect(defaultPort);

  if (port !== defaultPort) {
    console.warn(`Port ${defaultPort} is busy, using ${port} instead.`);
  }
  await app.listen(port);
  console.log(`🚀 App running on http://localhost:${port}`);
}
bootstrap();
